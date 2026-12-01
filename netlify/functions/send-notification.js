// Handles requests a signed-in client sends from the dashboard, and emails the team about them.
//
//   risk_request       ask for a different risk level
//   api_key_setup      first-time exchange connection (exchange, wallet, key, expiry date)
//   api_key_renewal    a new key to replace one that is expiring
//
// Security rules:
//  - Caller must be signed in; the client's name/email come from their verified
//    Clerk account, not from the request body.
//  - API secrets are NEVER put in an email. A submitted key is stored in the
//    client's Clerk privateMetadata (server-only), and the email just says a new
//    key is waiting there. The team clears it from the admin panel once applied.
//  - Everything placed in the email HTML is escaped.

var auth = require('../lib/auth');
var email = require('../lib/email');
var keys = require('../lib/keys');

function row(label, value) {
  return '<tr><td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;width:140px">' + auth.escapeHtml(label) +
    '</td><td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:600">' + auth.escapeHtml(value) + '</td></tr>';
}

function shell(title, sub, rows, footer) {
  return '<div style="font-family:sans-serif;max-width:540px;margin:0 auto;padding:32px">' +
    '<h2 style="margin:0 0 4px">' + auth.escapeHtml(title) + '</h2>' +
    '<p style="color:#666;margin:0 0 24px">' + auth.escapeHtml(sub) + '</p>' +
    '<table style="width:100%;border-collapse:collapse">' + rows + '</table>' +
    '<div style="margin-top:28px;padding:16px;background:#f9fafb;border-radius:8px;font-size:13px;color:#666">' + auth.escapeHtml(footer) + '</div></div>';
}

exports.handler = async function(event) {
  if (event.httpMethod === 'OPTIONS') return auth.corsPreflight('POST');
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  var gate = await auth.requireUser(event);
  if (gate.response) return gate.response;
  var user = gate.user;

  try {
    var body;
    try { body = JSON.parse(event.body || '{}'); }
    catch (e) { return auth.jsonResponse(400, { error: 'Bad request body' }); }

    var type        = ['api_key_setup', 'api_key_renewal'].indexOf(body.type) !== -1 ? body.type : 'risk_request';
    var clientName  = ((user.first_name || '') + ' ' + (user.last_name || '')).trim() || auth.primaryEmail(user);
    var clientEmail = auth.primaryEmail(user) || '—';
    var submittedAt = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }) + ' ET';
    var subject, html, extra = {};

    if (type === 'risk_request') {
      var reqLevel = Number(body.requested_level);
      if (!isFinite(reqLevel) || reqLevel < 0 || reqLevel > 100) return auth.jsonResponse(400, { error: 'Invalid risk level' });
      subject = 'Risk Change Request — ' + clientName + ' → ' + reqLevel + '%';
      html = shell('Risk Change Request', 'A client submitted a new risk level request.',
        row('Client', clientName) + row('Email', clientEmail) + row('Requested level', reqLevel + '%') + row('Submitted', submittedAt),
        'Log in to the AutoBot Admin Panel to approve or reject this request.');
    } else {
      var pub = user.public_metadata || {};
      // A client the team already set up on Hyperliquid (wallet on file) stays on Hyperliquid.
      var current = Object.assign({}, pub);
      if (!current.exchange && current.hl_address) current.exchange = 'hyperliquid';
      var sub = keys.parseSubmission(body, current);
      if (sub.error) return auth.jsonResponse(400, { error: sub.error });
      var nowIso = new Date().toISOString();

      // The key itself goes to private metadata (server-only). Public metadata gets only what the
      // dashboard needs to show: that a key was submitted, and when it expires.
      var newPublic = { api_key_submitted_at: nowIso, hl_api_key_expiry: sub.expiresOn };
      if (!pub.exchange) newPublic.exchange = sub.exchange;                        // never overwrite what the team set
      if (sub.exchange === 'hyperliquid' && !pub.hl_address) newPublic.hl_address = sub.wallet;
      var r = await fetch('https://api.clerk.com/v1/users/' + encodeURIComponent(user.id) + '/metadata', {
        method: 'PATCH',
        headers: { 'Authorization': 'Bearer ' + gate.secretKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          public_metadata: newPublic,
          private_metadata: {
            pending_api_key: sub.apiKey,
            pending_api_secret: sub.apiSecret || null,
            pending_api_exchange: sub.exchange,
            pending_wallet_address: sub.wallet || null,
            pending_api_key_expiry: sub.expiresOn,
            pending_api_key_submitted_at: nowIso
          }
        })
      });
      if (!r.ok) throw new Error('Could not store key in Clerk (' + r.status + ')');

      var isSetup = type === 'api_key_setup';
      var exName = keys.EXCHANGE_NAMES[sub.exchange];
      subject = (isSetup ? 'New Exchange Connection — ' : 'API Key Renewal — ') + clientName + ' (' + exName + ')';
      html = shell(isSetup ? 'New Exchange Connection' : 'API Key Renewal',
        isSetup ? 'A client connected their exchange for the first time.' : 'A client submitted a new API key.',
        row('Client', clientName) + row('Email', clientEmail) + row('Exchange', exName) +
        (sub.wallet ? row('Wallet', sub.wallet) : '') +
        row('Key (last 4)', '…' + sub.apiKey.slice(-4)) +
        row('Expires', sub.expiresOn ? keys.longDate(sub.expiresOn) : 'No expiry given') + row('Submitted', submittedAt),
        'The full key' + (sub.apiSecret ? ' and secret are' : ' is') + ' stored on this client in Clerk → Users → ' + clientEmail +
        ' → Metadata → Private (pending_api_key' + (sub.apiSecret ? ' / pending_api_secret' : '') + '). Update the bot, then open the client in the AutoBot Admin Panel and click "Mark key as applied" to delete it from there.');
      extra = { expires_on: sub.expiresOn, exchange: sub.exchange };
    }

    var mail = await email.sendToTeam(subject, html);
    if (!mail.sent) console.error('send-notification: team email not sent:', mail.reason);
    return auth.jsonResponse(200, Object.assign({ success: true, emailed: mail.sent }, extra));
  } catch (e) {
    console.error('send-notification:', e);
    return auth.jsonResponse(500, { error: 'Could not send request' });
  }
};
