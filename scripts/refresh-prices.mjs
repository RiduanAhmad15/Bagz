// Bagz – refresh the bundled price snapshot (src/prices.js) and the Volatility radar prices (src/radar-prices.js).
// Runs in GitHub Actions (workflow "Refresh prices"), or locally with: node scripts/refresh-prices.mjs
// Data: Yahoo Finance daily chart (1 year). No API keys needed.
import { writeFileSync, mkdirSync } from "node:fs";
import { DEFAULT_STOCKS } from "../src/stocks.js";
import { classifyTrend } from "../src/market.js";

// Volatility radar picks + "Stocks to consider" picks (src/volatility.js, src/ideas.js).
const RADAR = ["CIFR", "IREN", "LUNR", "IONQ", "RGTI", "HPE", "NU", "SOFI", "CMG", "CPNG"];
// Wider universe for the "stocks to consider" and "volatile under $50" screens (data/screen.json).
const SCREEN = ("SOFI NU GRAB RIVN LCID F PFE INTC SNAP PINS DKNG CCL AAL T VZ KVUE WBD RKLB ASTS JOBY ACHR SOUN BBAI HIMS OSCR CLSK MARA RIOT APLD WULF RGTI QUBT OKLO SMR NNE LUNR PLUG AFRM UPST OPEN NIO XPEV CPNG TOST DOCN U CIFR IREN IONQ CRWV NBIS HOOD PLTR CMCSA KHC BAC WFC CSCO CMG SBUX PYPL ON MRVL MU AMD SMCI DELL HPE NOK ERIC BTG KGC AG HL CDE B NEM GOLD UEC CCJ LAC MP USAR TMC QS EOSE SERV RXRX TEM CRSP BEAM NVAX MRNA BMY ABEV ITUB BBD VALE PBR STNE PAGS DLO MELI CRM PANW").split(" ");
const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; Bagz-refresh/1.0)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 100) / 100);
const sma = (a, n) => (a.length < n ? null : a.slice(-n).reduce((s, x) => s + x, 0) / n);
const pct = (a, b) => (b ? ((a - b) / b) * 100 : null);
function rsi(c, n = 14) {
  if (c.length <= n) return null;
  let g = 0, l = 0;
  for (let i = 1; i <= n; i++) { const d = c[i] - c[i - 1]; d > 0 ? (g += d) : (l -= d); }
  g /= n; l /= n;
  for (let i = n + 1; i < c.length; i++) { const d = c[i] - c[i - 1]; g = (g * (n - 1) + Math.max(d, 0)) / n; l = (l * (n - 1) + Math.max(-d, 0)) / n; }
  return l === 0 ? 100 : 100 - 100 / (1 + g / l);
}
function stdev(a) { const m = a.reduce((s, x) => s + x, 0) / a.length; return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); }
function hv(closes, n) {
  const lr = [];
  for (let i = 1; i < closes.length; i++) lr.push(Math.log(closes[i] / closes[i - 1]));
  const s = n ? lr.slice(-n) : lr;
  return s.length > 2 ? stdev(s) * Math.sqrt(252) * 100 : null;
}

async function chart(sym) {
  for (const host of ["query1", "query2", "query1"]) {
    const res = await fetch(`https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1y&interval=1d&includePrePost=false`, { headers: HEADERS });
    if (res.ok) {
      const r = (await res.json())?.chart?.result?.[0];
      if (!r) throw new Error(`${sym}: no result`);
      const q = r.indicators?.quote?.[0] || {};
      const rows = [];
      (r.timestamp || []).forEach((t, i) => {
        const c = q.close?.[i];
        if (c != null) rows.push({ t, d: new Date(t * 1000).toISOString().slice(0, 10), c, h: q.high?.[i] ?? c, l: q.low?.[i] ?? c, v: q.volume?.[i] ?? 0 });
      });
      const tp = r.meta?.currentTradingPeriod?.regular, now = Date.now() / 1000;
      if (tp && now >= tp.start && now < tp.end && rows.length > 1 && rows.at(-1).t >= tp.start) rows.pop(); // closed bars only
      return { meta: r.meta || {}, rows };
    }
    await sleep(1500);
  }
  throw new Error(`${sym}: HTTP error`);
}

function build(sym, { meta, rows }, spyRet) {
  const closes = rows.map((x) => x.c), highs = rows.map((x) => x.h), lows = rows.map((x) => x.l), close = closes.at(-1);
  const at = (n) => (closes.length > n ? closes[closes.length - 1 - n] : null);
  const t = {
    symbol: sym, currency: meta.currency || "USD", exchange: meta.fullExchangeName || meta.exchangeName || null,
    close: r2(close), closeDate: rows.at(-1).d,
    sma20: r2(sma(closes, 20)), sma50: r2(sma(closes, 50)), sma50Prev: r2(sma(closes.slice(0, -10), 50)), sma200: r2(sma(closes, 200)),
    rsi14: r2(rsi(closes)), high52w: r2(Math.max(...highs)), low52w: r2(Math.min(...lows)),
    chg1w: r2(pct(close, at(5))), chg1m: r2(pct(close, at(21))), chg3m: r2(pct(close, at(63))), chg6m: r2(pct(close, at(126))), chg1y: r2(pct(close, closes[0])),
    avgVol20d: Math.round(rows.slice(-20).reduce((s, x) => s + x.v, 0) / Math.min(20, rows.length)),
    recentLow20d: r2(Math.min(...lows.slice(-20))), recentHigh20d: r2(Math.max(...highs.slice(-20))),
    recentLow60d: r2(Math.min(...lows.slice(-60))), recentHigh60d: r2(Math.max(...highs.slice(-60))),
  };
  t.trend = classifyTrend(t);
  t.spark = closes.slice(-60).map(r2);
  // ATR (Wilder, 14 days)
  const tr = rows.slice(1).map((x, i) => Math.max(x.h - x.l, Math.abs(x.h - rows[i].c), Math.abs(x.l - rows[i].c)));
  let atr = tr.slice(0, 14).reduce((s, x) => s + x, 0) / 14;
  for (let i = 14; i < tr.length; i++) atr = (atr * 13 + tr[i]) / 14;
  // Beta vs SPY (daily simple returns, matched by date)
  const xs = [], ys = [];
  for (let i = 1; i < rows.length; i++) { const m = spyRet.get(rows[i].d); if (m != null) { xs.push(m); ys.push(rows[i].c / rows[i - 1].c - 1); } }
  const mx = xs.reduce((s, x) => s + x, 0) / xs.length, my = ys.reduce((s, x) => s + x, 0) / ys.length;
  let cov = 0, vr = 0;
  xs.forEach((x, i) => { cov += (x - mx) * (ys[i] - my); vr += (x - mx) ** 2; });
  let peak = closes[0], dd = 0;
  for (const c of closes) { peak = Math.max(peak, c); dd = Math.min(dd, c / peak - 1); }
  t.vol = { hv20: r2(hv(closes, 20)), hv60: r2(hv(closes, 60)), hv1y: r2(hv(closes)), atr14: r2(atr), atrPct: r2((atr / close) * 100), beta: r2(cov / vr), maxDD1y: r2(dd * 100), days: rows.length };
  return t;
}

const spy = await chart("SPY");
const spyRet = new Map(spy.rows.slice(1).map((x, i) => [x.d, x.c / spy.rows[i].c - 1]));
const out = {}, radar = {}, failed = [];
for (const s of DEFAULT_STOCKS.map((x) => x.symbol)) {
  try { out[s] = build(s, await chart(s), spyRet); } catch (e) { failed.push(s); console.error(e.message); }
  await sleep(400);
}
for (const s of RADAR) {
  try {
    const t = build(s, await chart(s), spyRet);
    radar[s] = { close: t.close, closeDate: t.closeDate, high52w: t.high52w, low52w: t.low52w, chg1m: t.chg1m, chg3m: t.chg3m, chg1y: t.chg1y, rsi14: t.rsi14, sma50: t.sma50, sma200: t.sma200, trend: t.trend, avgVolM: r2(t.avgVol20d / 1e6), ...t.vol };
  } catch (e) { failed.push(s); console.error(e.message); }
  await sleep(400);
}
const screen = {};
for (const s of [...new Set(SCREEN)]) {
  try {
    const t = build(s, await chart(s), spyRet);
    const { spark, ...rest } = t;
    screen[s] = rest;
  } catch (e) { console.error("screen", e.message); }
  await sleep(300);
}
if (Object.keys(out).length < DEFAULT_STOCKS.length * 0.8) { console.error("Too many failures:", failed); process.exit(1); }
const date = Object.values(out).map((t) => t.closeDate).sort().at(-1);
writeFileSync(new URL("../src/prices.js", import.meta.url),
  `// Bagz – bundled price snapshot (Yahoo daily data, close of ${date}). Generated by scripts/refresh-prices.mjs.\n// Used when the live feed fails. Each entry also carries volatility stats (vol): HV20/HV60/HV1y (annualised %),\n// ATR14 ($ and % of price), beta vs SPY (1y daily), and 1-year max drawdown.\nexport const PRICE_SNAPSHOT_DATE = "${date}";\nexport const PRICE_SNAPSHOT = ${JSON.stringify(out)};\n`);
writeFileSync(new URL("../src/radar-prices.js", import.meta.url),
  `// Bagz – Volatility radar prices (close of ${date}). Generated by scripts/refresh-prices.mjs.\nexport const RADAR_DATE = "${date}";\nexport const RADAR_PRICES = ${JSON.stringify(radar, null, 1)};\n`);
mkdirSync(new URL("../data/", import.meta.url), { recursive: true });
writeFileSync(new URL("../data/screen.json", import.meta.url), JSON.stringify(screen));
console.log(`Snapshot ${date}: ${Object.keys(out).length} stocks, ${Object.keys(radar).length} radar.`, failed.length ? `Failed: ${failed}` : "");
for (const t of Object.values(out)) console.log(t.symbol, t.closeDate, t.close, "1w", t.chg1w, "rsi", t.rsi14, "hv20", t.vol.hv20, "hv60", t.vol.hv60, "atr", t.vol.atr14, "beta", t.vol.beta, "hi20", t.recentHigh20d, "sma20", t.sma20);
console.log(JSON.stringify(radar));
