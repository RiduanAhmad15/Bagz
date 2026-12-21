# Bagz v2.8.0

Gen Z-friendly stock research for **US** stocks (SG names can be added by admin). Bagz turns a curated watchlist into opinionated **draft** investment briefings, regenerated **only when the admin taps Refresh** (no automatic schedule).

**v2.1.0 – zero-AI-cost mode (current):** the 23 analyses are **pre-generated** in `src/seed.js` (researched 11 Dec 2026 from the latest quarterly results) and ship with the build. No Claude API calls are made (`PAUSED=true`). Each card is enriched live, for free, from daily price data:
- latest close, 60-day sparkline, 1M/3M/1Y change, RSI, 50/200-day averages, 52-week range
- **trend badge** (rules-based)
- **entry zones** (aggressive/balanced/conservative), calculated from moving averages and recent lows

To refresh the research, edit `src/seed.js` and push. Or set `PAUSED=false`, add `ANTHROPIC_API_KEY`, and use Admin → Refresh: a newer AI analysis automatically overrides the base version for that stock.

Design: dark maroon with gold type, running neon-light borders and drifting fireflies in the background (all respect reduced-motion settings).

**v2.1.0 adds 11 stocks:** Novo Nordisk (NVO), Li Auto (LI), GlobalFoundries (GFS), Horizon Quantum (HQ), Inovio (INO), Akamai (AKAM), Nexxen (NEXN), SEALSQ (LAES), NVIDIA (NVDA), Apple (AAPL) and Tesla (TSLA).

**v2.5.0 adds BioCryst (BCRX):** full base analysis (Q3 2026 results, ORLADEYO vs Pharvaris, navenibart 2027 readout, BCX17725 data from 16 Dec). It also joins an admin-edited list automatically, once.

**v2.6.0 (21 Dec 2026):** prices refreshed to the 18 Dec close, both top-5 lists re-checked (LUNR replaces CRWV on the radar), and new deep-dives with exit plans for RBLX, VKTX, NKE, BCRX, SE, HQ and LAES in `src/dec21.js`.

**v2.7.0 adds Corning (GLW):** full base analysis with exit plan. It joins an admin-edited list automatically, once.

**v2.8.0 adds Salesforce (CRM) and Palo Alto Networks (PANW)** and refreshes prices to the 21 Dec close.

> This is an analysis opinion, not financial advice.

## What's inside

| Piece | Where |
|---|---|
| Cloudflare Worker (API + scheduler) | `src/index.js` |
| Research prompt + Claude API call with web search | `src/prompt.js` |
| Price history + computed technicals (SMA 20/50/200, RSI 14, 52W range, trend) | `src/market.js` |
| Default 23-stock universe (US-listed) | `src/stocks.js` |
| Single-page app (grid, stock card, search, admin) | `public/index.html` |
| Pre-generated base analyses (23 stocks) | `src/seed.js` |
| Storage | Cloudflare KV namespace `bagz-kv` (binding `BAGZ`) |

### How generation works
1. **Admin-only mode (current):** no cron triggers are configured, so nothing runs automatically. To restore a schedule, add crons back in `wrangler.jsonc`; then ticks run on Friday mornings, 07:00–08:50 SGT, every 10 minutes. A cycle starts only on scheduled Fridays: `SCHEDULE_ANCHOR` (first Friday, YYYY-MM-DD) plus every `SCHEDULE_EVERY_DAYS` (14) days. With `SCHEDULE_ANCHOR` empty, scheduled runs are **off**, but admin manual refresh still works.
2. Each tick generates up to `BATCH_SIZE` (4) stocks in parallel, so 12 stocks finish in about 30 minutes and 30 in about 80. Each stock gets up to 3 attempts per cycle.
3. For each stock, the Worker pulls one year of daily prices, computes technicals and the **trend badge** (rules-based, not AI), then asks Claude (with web search, up to `MAX_SEARCHES` = 5) for a structured JSON briefing covering: thesis, key takeaways, risks with warning signs, latest financials table, guidance, balance sheet, valuation vs peers, technical support/resistance, analyst consensus, dated catalysts, three-tier entry zones, an invalidation level, bull/bear cases, dividend, data notes and sources.
4. **Search** is **admin-only** by default (`PUBLIC_SEARCH=false`). When signed in, the admin sees the search bar and can generate any ticker on demand (cached 4 days).

### Admin (beta) — `/#/admin`
- Sign in as `rid.learn@gmail.com` with the `ADMIN_PASSWORD` secret. After 5 failed attempts the IP is locked out for 15 minutes.
- Edit, reorder, add (with ticker lookup) or remove stocks, **up to 30** (`MAX_STOCKS`).
- **Refresh all now** starts a manual cycle and generates in the browser 3 at a time, with a live log. **Generate pending only** fills in newly added names.

## Deploy

### 1. Secrets (Cloudflare dashboard → Workers & Pages → bagz → Settings → Variables and Secrets)
| Name | Type | Value |
|---|---|---|
| `ANTHROPIC_API_KEY` | Secret | Your Claude API key |
| `ADMIN_PASSWORD` | Secret | A long admin password |

### 2a. Cloudflare Git integration (recommended)
Workers & Pages → Create → **Import a repository** → `RiduanAhmad15/Bagz` → Deploy command `npx wrangler deploy`. Every push to `main` redeploys.

### 2b. Or GitHub Actions
Add repo secrets `CLOUDFLARE_API_TOKEN` (Edit Workers template) and `CLOUDFLARE_ACCOUNT_ID`, then run **Actions → Deploy to Cloudflare**.

### Custom domain
`wrangler.jsonc` maps `bagz.listedin.org` as a custom domain. Remove the `routes` block if you'd rather use only `bagz.<subdomain>.workers.dev`.

## Local dev
```bash
npm install
cp .dev.vars.example .dev.vars   # fill in keys
npx wrangler dev --test-scheduled
curl "http://localhost:8787/cdn-cgi/handler/scheduled?cron=*/10+*+*+*+*"
```

## Config (`wrangler.jsonc` → `vars`)
| Var | Default | Notes |
|---|---|---|
| `MODEL` | `claude-haiku-5-5` | Cheapest. `claude-sonnet-5-5` or `claude-opus-5-5` give more depth at higher cost. |
| `MAX_SEARCHES` | `5` | Web searches per stock ($0.01 each) |
| `PAUSED` | `true` | `true` = no AI calls; serves pre-generated base research |
| `PUBLIC_SEARCH` | `false` | `true` lets visitors search (rate-limited) |
| `MAX_STOCKS` | `30` | Watchlist cap |
| `BATCH_SIZE` | `4` | Stocks per 10-minute tick |
| `PUBLIC_SEARCH_DAILY_LIMIT` | `5` | Global visitor generations per day (only if public search is on) |

## Notes
- `PSQL` is Pasqal Holding SA (neutral-atom quantum computing), listed on Nasdaq since 28 Aug 2026. With little history as a listed company, its 200-day average and some financials may be unavailable.
- SG stocks were removed from the default list to save cost. To add them back, use Admin with Yahoo's `.SI` suffix (C6L.SI SIA, C52.SI ComfortDelGro, C09.SI CityDev, VC2.SI Olam, OV8.SI Sheng Siong).
- Price data comes from Yahoo Finance's public chart endpoint. If it fails, the model looks up the close via web search and flags this in the data notes.

Built by MohdR · v2.0.1
