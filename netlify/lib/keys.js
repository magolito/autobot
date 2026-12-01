// Shared rules for exchange API keys and their expiry dates.

var EXCHANGES = ['hyperliquid', 'bybit', 'binance'];
var EXCHANGE_NAMES = { hyperliquid: 'Hyperliquid', bybit: 'Bybit', binance: 'Binance' };
var MAX_DAYS = { hyperliquid: 180, bybit: 366, binance: 366 };   // Hyperliquid API wallets last 180 days at most
var REMIND_AT = [15, 10, 5, 1];                                  // days before expiry
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
var WALLET_RE = /^0x[0-9a-fA-F]{40}$/;
var HL_PRIVATE_KEY_RE = /^(0x)?[0-9a-fA-F]{64}$/;
var KEY_RE = /^\S{8,200}$/;

// Today's date (YYYY-MM-DD) in US Eastern time, where the team works.
function today(now) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now || new Date());
}
function dayNumber(ymd) { var p = ymd.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
// Whole days from today until `ymd`; 0 = expires today, negative = already expired. null if not a date.
function daysUntil(ymd, now) {
  ymd = String(ymd || '').slice(0, 10);
  if (!DATE_RE.test(ymd) || isNaN(dayNumber(ymd))) return null;
  return dayNumber(ymd) - dayNumber(today(now));
}
function longDate(ymd, locale) {
  var p = String(ymd).slice(0, 10).split('-');
  return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString(locale || 'en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
}

// Checks what a client submitted. `current` is their existing public metadata.
// Returns { error } or { exchange, apiKey, apiSecret, wallet, expiresOn }.
function parseSubmission(body, current, now) {
  current = current || {};
  var exchange = String(current.exchange || body.exchange || '').toLowerCase();
  if (EXCHANGES.indexOf(exchange) === -1) return { error: 'Choose your exchange.' };
  var apiKey = String(body.api_key || '').trim(), apiSecret = String(body.api_secret || '').trim();
  var wallet = String(body.wallet_address || current.hl_address || '').trim(), expiresOn = String(body.expires_on || '').trim();

  if (exchange === 'hyperliquid') {
    if (!WALLET_RE.test(wallet)) return { error: 'Enter your Hyperliquid wallet address (0x followed by 40 characters).' };
    if (!HL_PRIVATE_KEY_RE.test(apiKey)) return { error: 'Enter the API wallet private key from Hyperliquid (64 characters, usually starting with 0x).' };
    apiSecret = '';
  } else {
    if (!KEY_RE.test(apiKey)) return { error: 'Enter your API key.' };
    if (!KEY_RE.test(apiSecret)) return { error: 'Enter your API secret.' };
    wallet = '';
  }

  if (!expiresOn) {
    if (exchange === 'hyperliquid') return { error: 'Enter the date your API wallet expires.' };
    expiresOn = null;                                            // e.g. a Bybit key bound to an IP never expires
  } else {
    var left = daysUntil(expiresOn, now);
    if (left === null) return { error: 'Expiry date must be a valid date.' };
    if (left < 1) return { error: 'Expiry date must be in the future.' };
    if (left > MAX_DAYS[exchange]) return { error: exchange === 'hyperliquid' ? 'Hyperliquid API wallets last 180 days at most. Check the date.' : 'Expiry date is too far away. Check the date.' };
  }
  return { exchange: exchange, apiKey: apiKey, apiSecret: apiSecret, wallet: wallet, expiresOn: expiresOn };
}

module.exports = { EXCHANGES: EXCHANGES, EXCHANGE_NAMES: EXCHANGE_NAMES, REMIND_AT: REMIND_AT, DATE_RE: DATE_RE,
  today: today, daysUntil: daysUntil, longDate: longDate, parseSubmission: parseSubmission };
