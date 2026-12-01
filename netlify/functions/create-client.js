// Admin-only: create a client account that is tracked by monthly figures.
// No password is set and nothing is emailed to the client; they get a login later
// (password reset or invitation) when they are migrated.
var auth = require('../lib/auth');

var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function clean(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max); }

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return auth.corsPreflight('POST');
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  var gate = await auth.requireAdmin(event);
  if (gate.response) return gate.response;

  var body;
  try { body = JSON.parse(event.body || '{}'); }
  catch (e) { return auth.jsonResponse(400, { error: 'Bad request body' }); }

  var first = clean(body.first_name, 60), last = clean(body.last_name, 60), email = clean(body.email, 120).toLowerCase();
  if (!first) return auth.jsonResponse(400, { error: 'Enter the client\'s name.' });
  if (!EMAIL_RE.test(email)) return auth.jsonResponse(400, { error: 'Enter a valid email address.' });

  try {
    var res = await fetch('https://api.clerk.com/v1/users', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + gate.secretKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email_address: [email], first_name: first, last_name: last || undefined,
        skip_password_requirement: true, skip_password_checks: true,
        public_metadata: { data_mode: 'manual', exchange: 'manual', risk_level: 50 }
      })
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      var first_err = data && data.errors && data.errors[0];
      var msg = first_err ? (first_err.long_message || first_err.message) : ('Clerk error ' + res.status);
      return auth.jsonResponse(res.status === 422 ? 400 : 502, { error: msg });
    }
    return auth.jsonResponse(200, { success: true, id: data.id });
  } catch (e) {
    console.error('create-client:', e);
    return auth.jsonResponse(500, { error: 'Could not create the client.' });
  }
};
