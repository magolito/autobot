#!/usr/bin/env node
/* Lists English text on the public pages that has no Spanish translation in i18n.js.
 * Run after changing copy:  node tools/check_i18n.js      (no dependencies; exits 1 if anything is missing)
 * Text written by page scripts at runtime is not seen here — add those strings to i18n.js when you add them. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const PAGES = ['index.html', 'plans.html', 'results.html', 'login.html'];
// Same in both languages: brand and exchange names, tickers, numbers, client names.
const SAME = /^(AutoBot( Pro)?|Pro|Bybit|Hyperliquid|Binance|On-chain|Stop-loss|Drawdown|Trailing|Capital|Neutral|Company|BYBIT · HYPERLIQUID · BINANCE|© \d{4} AutoBot.*|[A-Z$]{2,6}(\/USDT)?|(LONG|SHORT) .*|Vol .*|RSI .*|[^A-Za-z]*(ms|hr|M|K)?[^A-Za-z]*)$/;

const el = { nodeType: 1, nodeName: 'HTML', parentNode: null, firstChild: null, lang: '', getAttribute: () => null, hasAttribute: () => false, setAttribute() {} };
const sandbox = { location: { search: '?lang=es', hash: '', pathname: '/' }, navigator: { language: 'es' }, localStorage: { getItem: () => null, setItem() {} }, history: {},
  document: { documentElement: el, readyState: 'complete', title: '', querySelectorAll: () => [], addEventListener() {} }, MutationObserver: class { observe() {} } };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8'), sandbox);
const t = sandbox.AutoBotLang.t;
const names = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/clients.json'), 'utf8')).clients.flatMap(c => [c.name, c.short]));
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const norm = s => decode(s).replace(/\s+/g, ' ').trim();

let missing = 0;
for (const page of PAGES) {
  let html = fs.readFileSync(path.join(ROOT, page), 'utf8');
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|blockquote)\b[\s\S]*?<\/\1>/gi, '')
             .replace(/<([a-z0-9]+)\b[^>]*\bdata-i18n="[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, '')      // whole-element translations
             .replace(/<([a-z0-9]+)\b[^>]*\bdata-(lang-switch|no-i18n)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
             .replace(/<p hidden>[\s\S]*?<\/p>/gi, '');
  const found = new Set();
  for (const m of html.matchAll(/\b(?:placeholder|aria-label|alt|title)="([^"]+)"/g)) found.add(norm(m[1]));
  for (const m of html.matchAll(/<meta (?:name|property)="[^"]*(?:description|title)"\s+content="([^"]+)"/g)) found.add(norm(m[1]));
  for (const m of html.replace(/<title>([^<]*)<\/title>/, '>$1<').matchAll(/>([^<>]+)</g)) found.add(norm(m[1]));
  for (const s of found) {
    if (!s || SAME.test(s) || names.has(s) || !/[A-Za-z]{2}/.test(s)) continue;
    if (t(s) === s) { missing++; console.log(page + ': ' + s); }
  }
}
const ids = new Set(PAGES.flatMap(p => [...fs.readFileSync(path.join(ROOT, p), 'utf8').matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1])));
console.log(missing ? '\n' + missing + ' string(s) have no Spanish translation — add them to i18n.js.' : 'All text on ' + PAGES.length + ' pages has a Spanish translation (' + ids.size + ' whole-element entries).');
process.exit(missing ? 1 : 0);
