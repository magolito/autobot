// Runs once a day (see netlify.toml). Finds clients whose exchange API key expires in
// 15, 10, 5 or 1 days, emails each of them a reminder, and emails the team one summary.
//
// Client emails need NOTIFY_FROM (a sender on a domain verified in Resend). Without it only
// the team summary is sent, and it says which clients were not emailed.

var auth = require('../lib/auth');
var email = require('../lib/email');
var keys = require('../lib/keys');

var DASHBOARD_URL = process.env.DASHBOARD_URL || 'https://autobot.trading/dashboard';

async function allUsers(secretKey) {
  var out = [], limit = 100;
  for (var offset = 0; ; offset += limit) {
    var r = await fetch('https://api.clerk.com/v1/users?limit=' + limit + '&offset=' + offset, { headers: { Authorization: 'Bearer ' + secretKey } });
    if (!r.ok) throw new Error('Clerk users failed (' + r.status + ')');
    var page = await r.json();
    if (!Array.isArray(page) || !page.length) break;
    out = out.concat(page);
    if (page.length < limit) break;
  }
  return out;
}

function clientEmailHtml(firstName, exchangeName, days, expiresOn) {
  var e = auth.escapeHtml, when = days === 1 ? 'tomorrow' : 'in ' + days + ' days';
  return '<div style="font-family:sans-serif;max-width:540px;margin:0 auto;padding:32px;color:#0e0e0c;line-height:1.6">' +
    '<h2 style="margin:0 0 12px">Your ' + e(exchangeName) + ' API key expires ' + when + '</h2>' +
    '<p>Hi' + (firstName ? ' ' + e(firstName) : '') + ',</p>' +
    '<p>The API key that connects AutoBot to your ' + e(exchangeName) + ' account expires on <strong>' + e(keys.longDate(expiresOn)) + '</strong>. ' +
    'Once it expires, AutoBot can no longer place or manage trades in your account until a new key is in place.</p>' +
    '<p><strong>To renew it:</strong></p>' +
    '<ol style="padding-left:20px"><li>Create a new API key on ' + e(exchangeName) + '.</li>' +
    '<li>Sign in to your AutoBot dashboard and click <strong>API key</strong>.</li>' +
    '<li>Paste the new key and its expiry date, then send it.</li></ol>' +
    '<p><a href="' + e(DASHBOARD_URL) + '" style="display:inline-block;background:#0e0e0c;color:#f2f1ed;padding:12px 22px;text-decoration:none">Open my dashboard</a></p>' +
    '<p style="color:#8c8c89;font-size:13px">We will never ask for your key by email. Only enter it in your AutoBot dashboard.</p></div>';
}

exports.handler = async function() {
  var secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) { console.error('key-expiry-reminders: CLERK_SECRET_KEY is not set'); return { statusCode: 500, body: 'Server not configured' }; }

  try {
    var due = [];
    (await allUsers(secretKey)).forEach(function(user) {
      var meta = user.public_metadata || {};
      var days = keys.daysUntil(meta.hl_api_key_expiry);
      if (user.banned || days === null || keys.REMIND_AT.indexOf(days) === -1) return;
      var exchange = String(meta.exchange || 'hyperliquid').toLowerCase();
      due.push({ user: user, days: days, expiresOn: String(meta.hl_api_key_expiry).slice(0, 10),
        exchangeName: keys.EXCHANGE_NAMES[exchange] || 'exchange',
        name: ((user.first_name || '') + ' ' + (user.last_name || '')).trim() || auth.primaryEmail(user), email: auth.primaryEmail(user) });
    });
    if (!due.length) return { statusCode: 200, body: 'No keys due for a reminder today' };

    var canEmail = email.canEmailClients();
    for (var i = 0; i < due.length; i++) {
      var d = due[i];
      if (!canEmail || !d.email) { d.result = canEmail ? 'no email address' : 'not emailed (NOTIFY_FROM not set)'; continue; }
      var res = await email.send(d.email, 'Your ' + d.exchangeName + ' API key expires ' + (d.days === 1 ? 'tomorrow' : 'in ' + d.days + ' days'),
        clientEmailHtml(d.user.first_name, d.exchangeName, d.days, d.expiresOn));
      d.result = res.sent ? 'emailed' : 'email failed';
      if (!res.sent) console.error('key-expiry-reminders: client email failed:', res.reason);
    }

    due.sort(function(a, b) { return a.days - b.days; });
    var e = auth.escapeHtml, td = 'padding:8px 10px;border-bottom:1px solid #eee;text-align:left';
    var rows = due.map(function(d) {
      return '<tr><td style="' + td + '"><strong>' + e(d.name) + '</strong><br><span style="color:#888">' + e(d.email || '—') + '</span></td><td style="' + td + '">' + e(d.exchangeName) +
        '</td><td style="' + td + '">' + d.days + (d.days === 1 ? ' day' : ' days') + '<br><span style="color:#888">' + e(keys.longDate(d.expiresOn)) + '</span></td><td style="' + td + '">' + e(d.result) + '</td></tr>';
    }).join('');
    var summary = await email.sendToTeam('API keys expiring soon — ' + due.length + ' client' + (due.length === 1 ? '' : 's'),
      '<div style="font-family:sans-serif;max-width:640px;margin:0 auto;padding:32px"><h2 style="margin:0 0 16px">API keys expiring soon</h2>' +
      '<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="' + td + '">Client</th><th style="' + td + '">Exchange</th><th style="' + td + '">Expires in</th><th style="' + td + '">Reminder</th></tr>' + rows + '</table></div>');
    if (!summary.sent) console.error('key-expiry-reminders: team summary not sent:', summary.reason);
    return { statusCode: 200, body: 'Reminders: ' + due.length };
  } catch (err) {
    console.error('key-expiry-reminders:', err);
    return { statusCode: 500, body: 'Reminder run failed' };
  }
};
