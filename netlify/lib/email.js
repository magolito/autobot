// Email via Resend. No npm dependencies.
//
// RESEND_API_KEY  required to send anything.
// NOTIFY_EMAIL    where team notifications go (default below).
// NOTIFY_FROM     sender, e.g. "AutoBot <notifications@autobot.trading>". Needs that domain verified in Resend.
//                 Without it we fall back to Resend's test sender, which can only deliver to the Resend
//                 account owner — fine for team notifications, but client emails are skipped.

var TEAM_EMAIL = process.env.NOTIFY_EMAIL || 'autobottradingai@gmail.com';
var TEST_SENDER = 'AutoBot <onboarding@resend.dev>';

function canEmailClients() { return !!(process.env.RESEND_API_KEY && process.env.NOTIFY_FROM); }

// Returns { sent: true } or { sent: false, reason }. Never throws.
async function send(to, subject, html) {
  var key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false, reason: 'RESEND_API_KEY is not set' };
  try {
    var res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.NOTIFY_FROM || TEST_SENDER, to: [].concat(to), subject: subject, html: html })
    });
    if (!res.ok) return { sent: false, reason: 'Resend ' + res.status + ': ' + (await res.text()).slice(0, 200) };
    return { sent: true };
  } catch (e) {
    return { sent: false, reason: String(e && e.message || e) };
  }
}

function sendToTeam(subject, html) { return send(TEAM_EMAIL, subject, html); }

module.exports = { send: send, sendToTeam: sendToTeam, canEmailClients: canEmailClients, TEAM_EMAIL: TEAM_EMAIL };
