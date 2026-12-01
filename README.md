# AutoBot — autobot.trading

Static site on Netlify, deployed automatically from `main`. No build step on Netlify; generated pages are committed.

## Pages

| File | What it is | Edit how |
|---|---|---|
| `index.html` | Homepage + lead form (Netlify Forms) | By hand |
| `results.html` | Client Results | **Generated** — edit `data/clients.json`, then rebuild |
| `plans.html` | Plans and prices | **Generated** — edit `tools/build_plans.py`, then rebuild |
| `login.html`, `dashboard.html` | Client portal (Clerk sign-in) | By hand |
| `admin.html` | Admin panel: clients, risk requests, monthly figures | By hand |

`/compare` redirects to `/plans` (see `netlify.toml`).

## Updating client results

1. Edit `data/clients.json` — `start` (invested), `end` (current value), `months`, and the `as_of_label` / `as_of_long` dates at the top (they fill every date on the page).
2. Run `python3 tools/build_pages.py` (Python 3, standard library only).
3. Commit `data/clients.json` and `results.html` together.

Never hand-edit `results.html` or `plans.html`; the next rebuild overwrites them. Shared head, base styles, nav, CTA band and footer for both live in `tools/templates/base.html` (the builders slice it at the `<!-- @main -->` and `<!-- @notes -->` markers); page styles in `tools/templates/results.css` and `plans.css`; shared animation helpers (count-up, dot field, reveals) in `tools/templates/motion.js`. Every animation has a reduced-motion fallback.

## Spanish / English

English is the source text and stays in the HTML. `i18n.js` (loaded by the home, plans, results and login pages) swaps in Spanish when the visitor's language is Spanish.

- Language is picked from `?lang=es|en`, then the visitor's saved choice, then the browser language, then English. The `EN / ES` link in the nav (any element with `data-lang-switch`) flips it.
- To change or add a translation, edit the `ES` list in `i18n.js`; the key is the exact English text. Sentences with links or bold inside use `data-i18n="id"` on the element plus an entry in `ES_HTML`. Text with numbers or dates uses a rule in `RULES`.
- Client quotes stay in the client's own words (anything inside `<blockquote>` or `data-no-i18n` is left alone).
- After changing copy on any of those pages, run `node tools/check_i18n.js`; it lists English text with no Spanish yet.
- The lead form sends a hidden `language` field (`en` / `es`) so you know which language to reply in.
- Not translated yet: `dashboard.html` and `admin.html`.

## Client dashboard data

- **Hyperliquid clients**: live, read from the wallet in `publicMetadata.hl_address`.
- **Monthly clients (e.g. Bybit)**: `publicMetadata.data_mode = "manual"`, entered in the admin panel:
  - `initial_capital`, `start_date` — set once.
  - `manual_snapshots: [{date, balance, deposit}]` — one per month; `deposit` is money added (negative = withdrawn).
  - Invested = `initial_capital` + all deposits. Gain is measured against invested, so deposits never count as profit.

## Exchange API keys and expiry reminders

- **First login**: an account nobody has configured yet is asked to connect its exchange on the dashboard (Hyperliquid: wallet address + API wallet private key + expiry date; Bybit / Binance: API key + secret, expiry optional).
- **Renewal**: the `API key` button on the dashboard opens the same form at any time.
- **Where the key goes**: Clerk → the user → Metadata → **Private** (`pending_api_key`, `pending_api_secret`, …). It is never emailed and never sent back to a browser. The team gets an email with the last 4 characters. After updating the bot, open the client in the admin panel and click **Mark key as applied**; that deletes it from Clerk.
- **Expiry date**: `publicMetadata.hl_api_key_expiry` (used for every exchange, despite the name). Set by the client's submission, or by the team in the admin panel.
- **Countdown**: the dashboard shows a banner from 15 days before expiry. `key-expiry-reminders` runs daily (schedule in `netlify.toml`) and, at 15, 10, 5 and 1 days before, emails the client and sends the team one summary.
- Rules for both live in `netlify/lib/keys.js`; email sending in `netlify/lib/email.js`.

Netlify env vars: `RESEND_API_KEY` (required for any email), `NOTIFY_EMAIL` (team inbox, default `autobottradingai@gmail.com`), `NOTIFY_FROM` (sender on a domain verified in Resend, e.g. `AutoBot <notifications@autobot.trading>`). **Without `NOTIFY_FROM`, clients are not emailed** — only the team summary goes out, from Resend's test sender, which can deliver only to the Resend account owner.

## Adding a client

1. Clerk dashboard → Users → Create user (name, email, password).
2. Edit the user's **public metadata**:
   - Hyperliquid: `hl_address`, `initial_capital`, `risk_level`.
   - Monthly (e.g. Bybit): `exchange: "bybit"`, `risk_level`; then set the start amount, start date and monthly updates from the admin panel.
3. Admin panel → Refresh.

## Pinned versions

- Clerk script: `6.40.0` on login/admin, `4.73.14` on the dashboard. Change only on purpose, then test sign-in.
- Node `22` for functions (`netlify.toml`, `.nvmrc`).

## Server functions (`netlify/functions`)

`key-expiry-reminders` is a scheduled job with no public URL. `get-clients`, `update-client`, `bybit-proxy` and `send-notification` verify the caller's Clerk session on the server (`netlify/lib/auth.js`). Admin-only: `get-clients`, `update-client`. `hl-proxy` is open: it only relays public Hyperliquid data for a wallet address.
Required Netlify env var: `CLERK_SECRET_KEY`. Secrets are never committed.

## Design rules

- Fonts: Playfair Display (headings), DM Sans (text), DM Mono (numbers, labels).
- Colors: cream `#f2f1ed`, ink `#0e0e0c`, grays `#8c8c89` / `#4e4e4b`; up `#1f6f4a`, down `#b4442f`.
- No taglines, eyebrows or helper captions. If a screen needs one to make sense, fix the layout instead.
- Legal and risk wording (footer disclosure, results notes, plan footnotes) stays.
