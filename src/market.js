// Market data helpers: daily price history + computed technicals (Yahoo Finance chart API).
// If the feed is unavailable, generation still runs and the model uses web search for price data.

const UA = { "User-Agent": "Mozilla/5.0 (compatible; Bagz/1.5; +https://bagz.listedin.org)" };

function sma(arr, n) {
  if (arr.length < n) return null;
  const s = arr.slice(-n);
  return s.reduce((a, b) => a + b, 0) / n;
}

function rsi(closes, n = 14) {
  if (closes.length <= n) return null;
  let gain = 0, loss = 0;
  for (let i = 1; i <= n; i++) {
    const d = closes[i] - closes[i - 1];
    if (d >= 0) gain += d; else loss -= d;
  }
  let ag = gain / n, al = loss / n;
  for (let i = n + 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1];
    ag = (ag * (n - 1) + Math.max(d, 0)) / n;
    al = (al * (n - 1) + Math.max(-d, 0)) / n;
  }
  if (al === 0) return 100;
  return 100 - 100 / (1 + ag / al);
}

const pct = (a, b) => (a != null && b ? ((a - b) / b) * 100 : null);
const r2 = (x) => (x == null || !isFinite(x) ? null : Math.round(x * 100) / 100);

export function classifyTrend(t) {
  if (!t || t.close == null || t.sma50 == null) return null;
  const { close, sma50, sma200, sma50Prev } = t;
  const rising = sma50Prev != null ? sma50 > sma50Prev : true;
  const falling = sma50Prev != null ? sma50 < sma50Prev : true;
  if (sma200 != null) {
    if (close > sma50 && sma50 > sma200 && rising) return "Uptrend";
    if (close < sma50 && sma50 < sma200 && falling) return "Downtrend";
    return "Sideways";
  }
  if (close > sma50 && rising) return "Uptrend";
  if (close < sma50 && falling) return "Downtrend";
  return "Sideways";
}

export async function getTechnicals(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1y&interval=1d&includePrePost=false`;
  const res = await fetch(url, { headers: UA, cf: { cacheTtl: 900 } });
  if (!res.ok) throw new Error(`price feed HTTP ${res.status}`);
  const j = await res.json();
  const r = j?.chart?.result?.[0];
  if (!r) throw new Error("price feed: no result");
  const ts = r.timestamp || [];
  const q = r.indicators?.quote?.[0] || {};
  const rows = [];
  for (let i = 0; i < ts.length; i++) {
    const c = q.close?.[i];
    if (c != null) rows.push({ t: ts[i], c, h: q.high?.[i] ?? c, l: q.low?.[i] ?? c, v: q.volume?.[i] ?? 0 });
  }
  if (rows.length < 5) throw new Error("price feed: not enough history");

  // Drop today's bar if the market is still open (we want the latest CLOSED price).
  const meta = r.meta || {};
  const now = Date.now() / 1000;
  const tp = meta.currentTradingPeriod?.regular;
  if (tp && now >= tp.start && now < tp.end && rows.length > 1) {
    const last = rows[rows.length - 1];
    if (last.t >= tp.start) rows.pop();
  }

  const closes = rows.map((x) => x.c);
  const last = rows[rows.length - 1];
  const close = last.c;
  const highs = rows.map((x) => x.h), lows = rows.map((x) => x.l);
  const vol20 = rows.slice(-20).reduce((a, b) => a + b.v, 0) / Math.min(20, rows.length);
  const at = (n) => (closes.length > n ? closes[closes.length - 1 - n] : null);

  const t = {
    symbol,
    currency: meta.currency || null,
    exchange: meta.fullExchangeName || meta.exchangeName || null,
    longName: meta.longName || meta.shortName || null,
    close: r2(close),
    closeDate: new Date(last.t * 1000).toISOString().slice(0, 10),
    sma20: r2(sma(closes, 20)),
    sma50: r2(sma(closes, 50)),
    sma50Prev: r2(sma(closes.slice(0, -10), 50)),
    sma200: r2(sma(closes, 200)),
    rsi14: r2(rsi(closes)),
    high52w: r2(Math.max(...highs)),
    low52w: r2(Math.min(...lows)),
    chg1w: r2(pct(close, at(5))),
    chg1m: r2(pct(close, at(21))),
    chg3m: r2(pct(close, at(63))),
    chg6m: r2(pct(close, at(126))),
    chg1y: r2(pct(close, closes[0])),
    avgVol20d: Math.round(vol20),
    recentLow20d: r2(Math.min(...lows.slice(-20))),
    recentHigh20d: r2(Math.max(...highs.slice(-20))),
    recentLow60d: r2(Math.min(...lows.slice(-60))),
    recentHigh60d: r2(Math.max(...highs.slice(-60))),
  };
  t.trend = classifyTrend(t);
  // Last 60 closes for the sparkline on the stock card.
  t.spark = closes.slice(-60).map(r2);
  return t;
}

// Resolve free text ("sheng siong", "AAPL", "D05") to a Yahoo symbol.
export async function resolveSymbol(q) {
  const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=8&newsCount=0`;
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`search HTTP ${res.status}`);
  const j = await res.json();
  const quotes = (j.quotes || []).filter((x) => x.symbol && (x.quoteType === "EQUITY" || x.quoteType === "ETF"));
  return quotes.map((x) => ({
    symbol: x.symbol,
    name: x.longname || x.shortname || x.symbol,
    exchange: x.exchDisp || x.exchange || "",
    market: x.symbol.endsWith(".SI") ? "SG" : (["NYQ", "NMS", "NGM", "NCM", "ASE", "PCX", "BTS"].includes(x.exchange) ? "US" : "OTHER"),
    currency: x.symbol.endsWith(".SI") ? "SGD" : "USD",
  }));
}

// Batch closes for the home grid: one Yahoo "spark" request per 20 symbols instead of one per stock,
// which keeps the Worker well inside its per-request limits. Closes only (no highs/lows), enough for
// last close, 1M change and the rules-based trend.
export async function getGridQuotes(symbols) {
  const out = {};
  const chunks = [];
  for (let i = 0; i < symbols.length; i += 20) chunks.push(symbols.slice(i, i + 20));
  await Promise.all(chunks.map(async (chunk) => {
    const url = `https://query1.finance.yahoo.com/v8/finance/spark?symbols=${chunk.map(encodeURIComponent).join(",")}&range=1y&interval=1d`;
    const res = await fetch(url, { headers: UA });
    if (!res.ok) throw new Error(`spark HTTP ${res.status}`);
    const j = await res.json();
    const now = Date.now() / 1000;
    for (const sym of chunk) {
      const d = j[sym];
      if (!d || !Array.isArray(d.close) || !Array.isArray(d.timestamp)) continue;
      const rows = [];
      d.timestamp.forEach((t, i) => { if (d.close[i] != null) rows.push({ t, c: d.close[i] }); });
      // Drop today's bar while the regular session (09:30–16:00 ET, ~6.5h after the bar's timestamp) is still open.
      if (rows.length > 1 && now < rows[rows.length - 1].t + 6.5 * 3600 + 900) rows.pop();
      if (rows.length < 5) continue;
      const c = rows.map((x) => x.c);
      const close = c[c.length - 1];
      const t = {
        close: r2(close),
        closeDate: new Date(rows[rows.length - 1].t * 1000).toISOString().slice(0, 10),
        sma50: r2(sma(c, 50)), sma50Prev: r2(sma(c.slice(0, -10), 50)), sma200: r2(sma(c, 200)),
        chg1m: r2(pct(close, c.length > 21 ? c[c.length - 22] : null)),
      };
      t.trend = classifyTrend(t);
      out[sym] = t;
    }
  }));
  return out;
}
