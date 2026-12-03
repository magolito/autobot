// Runs automatically when someone submits the application form on the site (Netlify calls a function
// with this exact name after each verified form submission).
//
//  1. Tells the team right away, with the answers laid out and the applicant's reply-to links.
//  2. Sends the applicant a short confirmation in their language, with the booking link when one is set.
//
// Optional settings (Netlify → Site configuration → Environment variables):
//   BOOKING_URL       link to the call-booking page; without it the email asks them to reply instead
//   TELEGRAM_USERNAME without the @; the Telegram line in the confirmation (defaults to the site's username)
//   WHATSAPP_NUMBER   digits only, international format; used for that line when no Telegram username is set
// Email itself uses the settings in lib/email.js (RESEND_API_KEY, NOTIFY_FROM, NOTIFY_EMAIL).

var email = require('../lib/email');
var esc = require('../lib/auth').escapeHtml;

function row(k, v) { return '<tr><td style="padding:6px 16px 6px 0;color:#6b6b66;white-space:nowrap">' + esc(k) + '</td><td style="padding:6px 0;color:#0e0e0c"><b>' + esc(v || '—') + '</b></td></tr>'; }

exports.handler = async function (event) {
  var p; try { p = JSON.parse(event.body || '{}').payload || {}; } catch (e) { return { statusCode: 400, body: 'bad payload' }; }
  if (p.form_name !== 'lead') return { statusCode: 200, body: 'ignored' };
  var d = p.data || {}, es = String(d.lang || '').slice(0, 2) === 'es';
  var name = [d.first_name, d.last_name].filter(Boolean).join(' ').trim() || d.name || '';
  var to = String(d.email || '').trim();
  var booking = process.env.BOOKING_URL || '', wa = String(process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  var tg = String(process.env.TELEGRAM_USERNAME || 'jamesgnthdip').replace(/^@/, '').replace(/[^A-Za-z0-9_]/g, '');
  var chatUrl = tg ? 'https://t.me/' + tg : (wa ? 'https://wa.me/' + wa : ''), chatName = tg ? 'Telegram' : 'WhatsApp';
  var phoneDigits = String(d.phone || '').replace(/\D/g, '');

  // 1. the team
  var team = '<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#0e0e0c">' +
    '<p style="font-size:16px;margin:0 0 12px"><b>New application' + (name ? ': ' + esc(name) : '') + '</b></p>' +
    '<table style="border-collapse:collapse">' +
    row('Capital', d.capital) + row('Can stay a year', d.horizon) + row('Experience', d.experience) + row('Exchange', d.exchange) +
    row('Email', to) + row('Phone', d.phone) + row('Language', es ? 'Spanish' : 'English') + '</table>' +
    '<p style="margin:16px 0 0">' +
    (to ? '<a href="mailto:' + esc(to) + '">Reply by email</a>' : '') +
    (phoneDigits ? ' &nbsp;·&nbsp; <a href="https://wa.me/' + phoneDigits + '">Open WhatsApp chat</a>' : '') + '</p></div>';
  var teamResult = await email.sendToTeam('New AutoBot application' + (d.capital ? ' · ' + d.capital : '') + (name ? ' · ' + name : ''), team);

  // 2. the applicant (needs a verified sender; skipped otherwise)
  var applicantResult = { sent: false, reason: 'no applicant email or no verified sender' };
  if (to && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to) && email.canEmailClients()) {
    var hi = (es ? 'Hola' : 'Hi') + (d.first_name ? ' ' + esc(d.first_name) : '') + ',';
    var body = es
      ? '<p>' + hi + '</p><p>Recibimos tu aplicación a AutoBot. La revisamos y te escribimos en menos de 24 horas.</p>' +
        (booking ? '<p>Si prefieres avanzar ya, agenda tu llamada de 20 minutos aquí:<br><a href="' + esc(booking) + '">' + esc(booking) + '</a></p>' : '<p>Si quieres adelantar, responde a este correo con los horarios que te sirven para una llamada de 20 minutos.</p>') +
        (chatUrl ? '<p>También puedes escribirnos por ' + chatName + ': <a href="' + chatUrl + '">' + chatUrl.replace('https://', '') + '</a></p>' : '') +
        '<p>El equipo de AutoBot</p><p style="color:#8c8c89;font-size:12px">Operar cripto implica un riesgo sustancial de pérdida. El rendimiento pasado no garantiza resultados futuros.</p>'
      : '<p>' + hi + '</p><p>We received your AutoBot application. We will review it and get back to you within 24 hours.</p>' +
        (booking ? '<p>If you would like to move faster, book your 20-minute call here:<br><a href="' + esc(booking) + '">' + esc(booking) + '</a></p>' : '<p>If you would like to move faster, reply to this email with a few times that work for a 20-minute call.</p>') +
        (chatUrl ? '<p>You can also message us on ' + chatName + ': <a href="' + chatUrl + '">' + chatUrl.replace('https://', '') + '</a></p>' : '') +
        '<p>The AutoBot team</p><p style="color:#8c8c89;font-size:12px">Trading crypto involves substantial risk of loss. Past performance does not guarantee future results.</p>';
    applicantResult = await email.send(to, es ? 'Recibimos tu aplicación a AutoBot' : 'We received your AutoBot application',
      '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0e0e0c">' + body + '</div>');
  }
  console.log('lead notification', JSON.stringify({ team: teamResult, applicant: applicantResult }));
  return { statusCode: 200, body: 'ok' };
};
