// Read-only proxy to Hyperliquid's public info API (account state + fills for one wallet).
// The data is public on-chain, so this needs no secrets; it only accepts a well-formed wallet address.
var HL_INFO = 'https://api.hyperliquid.xyz/info';
var ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
var JSON_HEADERS = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' };

function reply(statusCode, obj) { return { statusCode: statusCode, headers: JSON_HEADERS, body: JSON.stringify(obj) }; }

async function info(payload) {
  var r = await fetch(HL_INFO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!r.ok) throw new Error('Hyperliquid ' + payload.type + ' failed (' + r.status + ')');
  return r.json();
}

exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  var address;
  try { address = String(JSON.parse(event.body || '{}').address || '').trim(); }
  catch (e) { return reply(400, { error: 'Bad request body' }); }
  if (!ADDRESS_RE.test(address)) return reply(400, { error: 'Missing or invalid address' });

  try {
    var results = await Promise.all([
      info({ type: 'clearinghouseState', user: address }),
      info({ type: 'userFills', user: address })
    ]);
    return reply(200, { state: results[0], fills: results[1] });
  } catch (e) {
    console.error('hl-proxy:', e);
    return reply(502, { error: 'Could not load Hyperliquid data' });
  }
};
