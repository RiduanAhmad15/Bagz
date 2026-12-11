# Bagz v1.5.0

Gen Z-friendly stock research for **US and Singapore** markets. Bagz turns a curated watchlist into opinionated **draft** investment briefings, regenerated every **Tuesday and Friday at 7:00 AM SGT**.

> This is an analysis opinion, not financial advice.

## What's inside

| Piece | Where |
|---|---|
| Cloudflare Worker (API + scheduler) | `src/index.js` |
| Research prompt + Claude API call with web search | `src/prompt.js` |
| Price history + computed technicals (SMA 20/50/200, RSI 14, 52W range, trend) | `src/market.js` |
| Default 20-stock universe (15 US + 5 SG) | `src/stocks.js` |
| Single-page app (grid, stock card, search, admin) | `public/index.html` |
| Storage | Cloudflare KV namespace `bagz-kv` (binding `BAGZ`) |

### How generation works
1. A cron tick runs **every 10 minutes**. If a Tue/Fri 07:00 SGT slot has passed since the last cycle began, a new cycle starts.
2. Each tick generates up to `BATCH_SIZE` (4) stocks in parallel, so 20 stocks finish in about 50 minutes and 30 in about 80. Each stock gets up to 3 attempts per cycle.
3. For each stock, the Worker pulls one year of daily prices, computes technicals and the **trend badge** (rules-based, not AI), then asks Claude (with web search, up to 10 searches) for a structured JSON briefing covering: thesis, key takeaways, risks with warning signs, latest financials table, guidance, balance sheet, valuation vs peers, technical support/resistance, analyst consensus, dated catalysts, three-tier entry zones, an invalidation level, bull/bear cases, dividend, data notes and sources.
4. **Search**: any ticker or company name resolves to candidates. Picking one generates a fresh card on demand (cached 4 days). The limits are 5 new analyses per IP per day and 40 a day overall, configurable through `PUBLIC_SEARCH_DAILY_LIMIT`.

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
| `MODEL` | `claude-opus-5-5` | Most detailed. Switch to `claude-sonnet-5-5` to cut cost. |
| `MAX_STOCKS` | `30` | Watchlist cap |
| `BATCH_SIZE` | `4` | Stocks per 10-minute tick |
| `PUBLIC_SEARCH_DAILY_LIMIT` | `40` | Global on-demand generations per day |

## Notes
- `PSQL` in the original list doesn't match a ticker we could confirm. It's flagged "(verify ticker)", so fix it in Admin.
- SGX symbols use Yahoo's `.SI` suffix (C6L.SI SIA, C52.SI ComfortDelGro, C09.SI CityDev, VC2.SI Olam, OV8.SI Sheng Siong).
- Price data comes from Yahoo Finance's public chart endpoint. If it fails, the model looks up the close via web search and flags this in the data notes.

Built by MohdR · v1.5.0
