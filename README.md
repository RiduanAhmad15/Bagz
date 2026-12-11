# Bagz v1.6.2

Gen Z-friendly stock research for **US** stocks (SG names can be added by admin). Bagz turns a curated watchlist into opinionated **draft** investment briefings, regenerated **only when the admin taps Refresh** (no automatic schedule).

**Low-cost mode (current):** Claude Haiku 5.5, max 5 web searches per stock, admin-only manual runs, public search off. Roughly $0.06 per stock, so about $0.70 per full refresh of 12 stocks. You pay only when you refresh.

> This is an analysis opinion, not financial advice.

## What's inside

| Piece | Where |
|---|---|
| Cloudflare Worker (API + scheduler) | `src/index.js` |
| Research prompt + Claude API call with web search | `src/prompt.js` |
| Price history + computed technicals (SMA 20/50/200, RSI 14, 52W range, trend) | `src/market.js` |
| Default 12-stock universe (US) | `src/stocks.js` |
| Single-page app (grid, stock card, search, admin) | `public/index.html` |
| Bundled snapshot of saved analyses | `src/seed.json` |
| Storage | Cloudflare KV namespace `bagz-kv` (binding `BAGZ`) |

### How generation works
1. **Admin-only mode (current):** no cron triggers are configured, so nothing runs automatically. To restore a schedule, add crons back in `wrangler.jsonc`; then ticks run on Friday mornings, 07:00–08:50 SGT, every 10 minutes. A cycle starts only on scheduled Fridays: `SCHEDULE_ANCHOR` (first Friday, YYYY-MM-DD) plus every `SCHEDULE_EVERY_DAYS` (14) days. With `SCHEDULE_ANCHOR` empty, scheduled runs are **off**, but admin manual refresh still works.
2. Each tick generates up to `BATCH_SIZE` (4) stocks in parallel, so 12 stocks finish in about 30 minutes and 30 in about 80. Each stock gets up to 3 attempts per cycle.
3. For each stock, the Worker pulls one year of daily prices, computes technicals and the **trend badge** (rules-based, not AI), then asks Claude (with web search, up to `MAX_SEARCHES` = 5) for a structured JSON briefing covering: thesis, key takeaways, risks with warning signs, latest financials table, guidance, balance sheet, valuation vs peers, technical support/resistance, analyst consensus, dated catalysts, three-tier entry zones, an invalidation level, bull/bear cases, dividend, data notes and sources.
4. **Search** is **admin-only** by default (`PUBLIC_SEARCH=false`). When signed in, the admin sees the search bar and can generate any ticker on demand (cached 4 days).

### Always populated, no API cost (v1.6.1)
- **Bundled snapshot:** `src/seed.json` holds the latest saved analyses and ships with every deploy. When storage has no record for a stock, the snapshot is shown, so a fresh deploy (or a reset KV) is never empty. Building and deploying never calls Claude.
- **Live market data:** every watchlist tile shows the latest close, 1-month change and the rules-based trend badge from free Yahoo price data (cached 30 min). Stocks without an AI briefing open a free "live snapshot" card.
- **API credits are spent only by the admin**: *Refresh all now* or *Generate pending only* (which now also retries stocks that hit the 3-failure limit), plus search when signed in.
- **Updating the snapshot:** after an admin run, tap **Download snapshot** and commit the file as `src/seed.json`. The next deploy bundles it.

### All 12 briefed + Research & insights (v1.6.2)
- The 8 stocks that were pending (NKE, CAT, UNH, PSQL, UBER, SE, BA, NVA) now ship with briefings in `src/seed.json`, written in a Claude research session from cited web sources (model shown as "Claude research session (web search)"). They have no stored price history, so the Worker attaches live technicals (`liveTechnicals: true`) when the card is opened.
- Every stock page (AI briefing or live card) has a **Research & insights** block: investor relations, SEC EDGAR filings, earnings-call transcripts, analyst ratings, financial statistics, Yahoo Finance, Finviz, TradingView, Google News, Reddit and StockTwits, plus a short "How to use this research" guide.
- NVA's exchange is now NYSE American (Nova Minerals redomiciled to the US in June 2026).

### Admin (beta) — `/#/admin`
- Sign in as `rid.learn@gmail.com` with the `ADMIN_PASSWORD` secret. After 5 failed attempts the IP is locked out for 15 minutes.
- Edit, reorder, add (with ticker lookup) or remove stocks, **up to 30** (`MAX_STOCKS`).
- **Refresh all now** starts a manual cycle and generates in the browser 3 at a time, with a live log. **Generate pending only** fills in newly added names. **Download snapshot** saves current analyses as `seed.json`.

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
| `PAUSED` | `false` | `true` stops all AI generation |
| `PUBLIC_SEARCH` | `false` | `true` lets visitors search (rate-limited) |
| `MAX_STOCKS` | `30` | Watchlist cap |
| `BATCH_SIZE` | `4` | Stocks per 10-minute tick |
| `PUBLIC_SEARCH_DAILY_LIMIT` | `5` | Global visitor generations per day (only if public search is on) |

## Notes
- `PSQL` is Pasqal Holding SA (neutral-atom quantum computing), listed on Nasdaq since 28 Aug 2026. With little history as a listed company, its 200-day average and some financials may be unavailable.
- SG stocks were removed from the default list to save cost. To add them back, use Admin with Yahoo's `.SI` suffix (C6L.SI SIA, C52.SI ComfortDelGro, C09.SI CityDev, VC2.SI Olam, OV8.SI Sheng Siong).
- Price data comes from Yahoo Finance's public chart endpoint. If it fails, the model looks up the close via web search and flags this in the data notes.

Built by MohdR · v1.6.2
