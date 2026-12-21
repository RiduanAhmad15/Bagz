// Bagz v2.1.0 – Cloudflare Worker. Serves pre-generated base analyses (src/seed.js) enriched with
// live price data (free Yahoo chart feed). AI generation is optional and OFF by default (PAUSED=true).
import { DEFAULT_STOCKS } from "./stocks.js";
import { getTechnicals, resolveSymbol, getGridQuotes } from "./market.js";
import { buildUserPrompt, callClaude } from "./prompt.js";
import { SEED, SEED_DATE, SEED_AUTHOR } from "./seed.js";
import { applyUpdate } from "./updates.js";
import { PRICE_SNAPSHOT, PRICE_SNAPSHOT_DATE } from "./prices.js";
import { IDEAS, IDEAS_AS_OF, IDEAS_METHOD } from "./ideas.js";
import { VOL_AS_OF, VOL_DEFINITIONS, VOL_PICKS, VOL_RUNNERS_UP, VOL_SOURCES } from "./volatility.js";

const SGT = 8 * 3600 * 1000;
const CYCLE_HOUR_SGT = 7;
const DAY_MS = 86400000;
const SEARCH_CACHE_MS = 4 * 24 * 3600 * 1000;
const SYMBOL_RE = /^[A-Z0-9][A-Z0-9.\-]{0,14}$/;

// ---------- helpers ----------
const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
const err = (msg, status = 400) => json({ error: msg }, status);
const sgtDate = (ms = Date.now()) => new Date(ms + SGT).toISOString().slice(0, 10);

// Scheduled runs: SCHEDULE_ANCHOR (YYYY-MM-DD, SGT) at 07:00 SGT, then every SCHEDULE_EVERY_DAYS days.
function anchorMs(env) {
  const a = String(env.SCHEDULE_ANCHOR || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a)) return null;
  return Date.parse(`${a}T00:00:00Z`) + CYCLE_HOUR_SGT * 3600000 - SGT;
}
function currentSlot(env, now = Date.now()) {
  const a = anchorMs(env);
  if (a == null || now < a) return null;
  const every = Math.max(1, Number(env.SCHEDULE_EVERY_DAYS || 14)) * DAY_MS;
  const time = a + Math.floor((now - a) / every) * every;
  return { id: sgtDate(time), time };
}
function nextSlot(env, now = Date.now()) {
  const a = anchorMs(env);
  if (a == null) return null;
  if (now < a) return a;
  const every = Math.max(1, Number(env.SCHEDULE_EVERY_DAYS || 14)) * DAY_MS;
  return a + (Math.floor((now - a) / every) + 1) * every;
}

// Stocks added in a release join an admin-edited list once (later removals by the admin stick).
const RELEASE_ADDS = [{ key: "mig:add-bcrx", symbol: "BCRX" }, { key: "mig:add-glw", symbol: "GLW" }, { key: "mig:add-crm", symbol: "CRM" }, { key: "mig:add-panw", symbol: "PANW" }];
async function getStocks(env) {
  const list = await env.BAGZ.get("cfg:stocks", "json");
  if (!list) return DEFAULT_STOCKS;
  let changed = false;
  for (const a of RELEASE_ADDS) {
    if (await env.BAGZ.get(a.key)) continue;
    const def = DEFAULT_STOCKS.find((s) => s.symbol === a.symbol);
    if (def && !list.some((s) => s.symbol === a.symbol)) { list.push(def); changed = true; }
    await env.BAGZ.put(a.key, "1");
  }
  if (changed) await env.BAGZ.put("cfg:stocks", JSON.stringify(list));
  return list;
}
async function getMeta(env) {
  return (await env.BAGZ.get("meta", "json")) || {};
}
async function putMeta(env, meta) {
  await env.BAGZ.put("meta", JSON.stringify(meta));
}

const clean = (s, n = 400) => (typeof s === "string" ? s.slice(0, n) : "");

function normaliseAnalysis(raw, stock, tech, meta) {
  const a = { ...raw };
  a.call = ["BUY", "HOLD", "SELL"].includes(String(a.call).toUpperCase()) ? String(a.call).toUpperCase() : "HOLD";
  const words = clean(a.oneLiner, 300).split(/\s+/).filter(Boolean);
  a.oneLiner = words.length >= 20 ? words.slice(0, 19).join(" ").replace(/[,;:]$/, "") + "." : words.join(" ");
  a.trend = tech?.trend || (["Uptrend", "Sideways", "Downtrend"].includes(a.trend) ? a.trend : "Sideways");
  a.lastClose = tech?.close ?? (typeof a.lastClose === "number" ? a.lastClose : null);
  a.closeDate = tech?.closeDate || a.closeDate || null;
  a.currency = stock.currency || tech?.currency || a.currency || "";
  a.symbol = stock.symbol;
  a.name = stock.name || a.company;
  a.market = stock.market;
  a.exchange = stock.exchange || a.exchange || tech?.exchange || "";
  a.technicalData = tech || null;
  a.generatedAt = new Date().toISOString();
  Object.assign(a, meta);
  a.disclaimer = "This is an analysis opinion, not financial advice.";
  return a;
}

export async function generateOne(env, stock, cycleId) {
  if (env.PAUSED === "true") throw new Error("Generation is paused by the admin");
  let tech = null;
  try {
    tech = await getTechnicals(stock.symbol);
  } catch (e) {
    console.log(`technicals failed for ${stock.symbol}: ${e.message}`);
  }
  const prompt = buildUserPrompt(stock, tech, sgtDate());
  const { analysis, usage } = await callClaude(env, prompt);
  const rec = normaliseAnalysis(analysis, stock, tech, { cycleId, model: env.MODEL, usage });
  if (!rec.company) rec.company = stock.name;
  await env.BAGZ.put(`a:${stock.symbol}`, JSON.stringify(rec));
  return rec;
}

// ---------- base analyses + live price enrichment (no AI) ----------
async function techCached(symbol) {
  const cache = caches.default;
  const key = new Request(`https://bagz-cache/tech/${encodeURIComponent(symbol)}`);
  const hit = await cache.match(key);
  if (hit) return hit.json();
  let t, ttl = 1800;
  try {
    t = await getTechnicals(symbol);
  } catch (e) {
    // Live feed failed (rate limits etc.): fall back to the bundled snapshot and retry live in 10 min.
    const snap = PRICE_SNAPSHOT[symbol];
    if (!snap) throw e;
    t = { ...snap, snapshot: true }; ttl = 600;
  }
  await cache.put(key, new Response(JSON.stringify(t), { headers: { "content-type": "application/json", "cache-control": `public, max-age=${ttl}` } }));
  return t;
}

// One cached batch of closes for the whole grid (30 min). Falls back to the bundled snapshot per symbol.
async function gridQuotesCached(symbols) {
  const cache = caches.default;
  const key = new Request(`https://bagz-cache/grid/${encodeURIComponent(symbols.join(","))}`);
  const hit = await cache.match(key);
  if (hit) return hit.json();
  let q = {}, ttl = 1800;
  try { q = await getGridQuotes(symbols); } catch (e) { ttl = 300; }
  if (Object.keys(q).length < symbols.length) ttl = Math.min(ttl, 600);
  await cache.put(key, new Response(JSON.stringify(q), { headers: { "content-type": "application/json", "cache-control": `public, max-age=${ttl}` } }));
  return q;
}

const fmtPx = (x) => (x == null ? "?" : x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2));

export function liveEntryZones(t) {
  if (!t || t.close == null) return null;
  const c = t.close;
  const named = [
    ["20-day average", t.sma20], ["50-day average", t.sma50], ["200-day average", t.sma200],
    ["20-day low", t.recentLow20d], ["60-day low", t.recentLow60d], ["52-week low", t.low52w],
  ].filter(([, v]) => v != null && v < c * 0.99).sort((a, b) => b[1] - a[1]);
  const s1 = named[0] || ["level 8% below the close", c * 0.92];
  let s2 = named.find(([, v]) => v < s1[1] * 0.96) || ["level 15% below the close", Math.min(c * 0.85, s1[1] * 0.92)];
  const z = (lo, hi) => `${fmtPx(lo)}–${fmtPx(hi)}`;
  const floor = t.low52w != null && t.low52w < s2[1] ? t.low52w : s2[1] * 0.93;
  return {
    aggressive: { zone: z(c * 0.97, c), rationale: `Within 3% of the latest close (${fmtPx(c)}). For buyers happy to start small now and average in.` },
    balanced: { zone: z(s1[1] * 0.98, s1[1] * 1.01), rationale: `Around the nearest support below price: the ${s1[0]} (${fmtPx(s1[1])}).` },
    conservative: { zone: z(s2[1] * 0.97, s2[1] * 1.01), rationale: `A deeper pullback to the ${s2[0]} (${fmtPx(s2[1])}), which gives more margin of safety.` },
    invalidation: `A sustained close below ${fmtPx(floor)} would break the recent price structure. Reassess the call if that happens.`,
    method: `Zones are calculated automatically from moving averages and recent lows (close of ${t.closeDate}), not by AI. They are suggestions, not guaranteed levels.`,
  };
}

function liveTechSummary(t) {
  if (!t || t.close == null) return null;
  const pos = (v, n) => (v == null ? "" : t.close >= v ? `above its ${n}` : `below its ${n}`);
  const parts = [pos(t.sma50, "50-day average"), pos(t.sma200, "200-day average")].filter(Boolean).join(" and ");
  const rsi = t.rsi14 == null ? "" : t.rsi14 >= 70 ? ` RSI ${t.rsi14} is overbought (above 70), so it may be stretched.` : t.rsi14 <= 30 ? ` RSI ${t.rsi14} is oversold (below 30), so selling may be overdone.` : ` RSI ${t.rsi14} is neutral.`;
  const range = t.high52w && t.low52w ? ` It sits ${Math.round(((t.close - t.low52w) / (t.high52w - t.low52w || 1)) * 100)}% of the way up its 52-week range (${fmtPx(t.low52w)}–${fmtPx(t.high52w)}).` : "";
  return `Price is ${parts || "trading with limited history"}.${rsi}${range}`;
}

function fromSeed(stock) {
  const s = applyUpdate(SEED[stock.symbol], stock.symbol);
  if (!s) return null;
  return {
    ...s, symbol: stock.symbol, name: stock.name, market: stock.market,
    exchange: stock.exchange || "", currency: stock.currency || "USD",
    generatedAt: s.updatedAt || SEED_DATE, model: SEED_AUTHOR, cycleId: "base-v2", base: true,
    disclaimer: "This is an analysis opinion, not financial advice.",
  };
}

async function bestRecord(env, stock) {
  const kv = await env.BAGZ.get(`a:${stock.symbol}`, "json");
  const seed = fromSeed(stock);
  if (kv && (!seed || kv.generatedAt > seed.generatedAt)) return kv; // newer AI refresh wins
  return seed || kv || null;
}

async function enrich(rec, symbol) {
  let t = null;
  try { t = await techCached(symbol); } catch (e) { /* live data optional */ }
  const out = { ...rec };
  if (t && t.close != null) {
    out.lastClose = t.close; out.closeDate = t.closeDate; out.trend = t.trend || out.trend; out.technicalData = t;
    if (out.base || !out.entryPoints) out.entryPoints = liveEntryZones(t);
    out.technicals = { ...(out.technicals || {}), summary: liveTechSummary(t) || out.technicals?.summary };
    out.live = !t.snapshot;
    if (PRICE_SNAPSHOT[symbol]?.vol) out.volStats = { ...PRICE_SNAPSHOT[symbol].vol, asOf: PRICE_SNAPSHOT_DATE };
    out.priceSource = t.snapshot ? "snapshot" : "live";
  } else {
    out.trend = out.trend || null;
    if (out.base) out.entryPoints = { method: "Live price levels are unavailable right now, so entry zones can't be calculated. Try again later." };
    out.live = false;
  }
  return out;
}

async function withLock(env, symbol, fn) {
  const key = `lock:${symbol}`;
  if (await env.BAGZ.get(key)) throw Object.assign(new Error("generation already in progress"), { code: 409 });
  await env.BAGZ.put(key, String(Date.now()), { expirationTtl: 900 });
  try {
    return await fn();
  } finally {
    await env.BAGZ.delete(key);
  }
}

// ---------- scheduled cycle ----------
async function pendingFor(env, stocks, meta) {
  const recs = await Promise.all(stocks.map((s) => env.BAGZ.get(`a:${s.symbol}`, "json")));
  const fails = meta.fails || {};
  return stocks.filter((s, i) => (!recs[i] || recs[i].cycleId !== meta.cycleId) && (fails[s.symbol] || 0) < 3);
}

async function tick(env) {
  if (!env.ANTHROPIC_API_KEY) return; // nothing to do until the secret is set
  if (env.PAUSED === "true") return; // generation paused by config
  let meta = await getMeta(env);
  const slot = currentSlot(env);
  if (!slot) return; // scheduled runs are off (no anchor yet) or first run not reached
  if (!meta.cycleId || (meta.cycleStartedAt || 0) < slot.time) {
    meta = { cycleId: slot.id, cycleStartedAt: Date.now(), source: "schedule", done: false, fails: {} };
    await putMeta(env, meta);
    console.log(`Started cycle ${meta.cycleId}`);
  }
  if (meta.done) return;

  const stocks = await getStocks(env);
  const pending = await pendingFor(env, stocks, meta);
  if (pending.length === 0) {
    meta.done = true;
    meta.completedAt = Date.now();
    await putMeta(env, meta);
    return;
  }
  const batch = pending.slice(0, Number(env.BATCH_SIZE || 4));
  const results = await Promise.allSettled(
    batch.map((s) => withLock(env, s.symbol, () => generateOne(env, s, meta.cycleId)))
  );
  const latest = await getMeta(env);
  if (latest.cycleId !== meta.cycleId) return;
  latest.fails = latest.fails || {};
  results.forEach((r, i) => {
    if (r.status === "rejected" && r.reason?.code !== 409) {
      const sym = batch[i].symbol;
      latest.fails[sym] = (latest.fails[sym] || 0) + 1;
      latest.lastError = `${sym}: ${String(r.reason?.message || r.reason).slice(0, 200)}`;
      console.log(`generation failed ${latest.lastError}`);
    }
  });
  await putMeta(env, latest);
}

// ---------- auth ----------
async function sha(s) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}
async function safeEqual(a, b) {
  const [x, y] = await Promise.all([sha(a), sha(b)]);
  return crypto.subtle.timingSafeEqual ? crypto.subtle.timingSafeEqual(x, y) : x.every((v, i) => v === y[i]);
}
async function isAdmin(req, env) {
  const h = req.headers.get("authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!tok || tok.length < 32) return false;
  return !!(await env.BAGZ.get(`sess:${tok}`));
}
const ipOf = (req) => req.headers.get("cf-connecting-ip") || "unknown";

async function bump(env, key, ttl) {
  const n = Number((await env.BAGZ.get(key)) || 0) + 1;
  await env.BAGZ.put(key, String(n), { expirationTtl: ttl });
  return n;
}

// ---------- API ----------
async function handleApi(req, env, url) {
  const p = url.pathname;
  const m = req.method;

  if (p === "/api/stocks" && m === "GET") {
    const [stocks, meta] = await Promise.all([getStocks(env), getMeta(env)]);
    const quotes = await gridQuotesCached(stocks.map((s) => s.symbol));
    const recs = await Promise.all(stocks.map(async (s) => {
      const r = await bestRecord(env, s);
      if (!r) return null;
      const t = quotes[s.symbol] || PRICE_SNAPSHOT[s.symbol] || null;
      return { ...r, trend: t?.trend || r.trend || null, lastClose: t?.close ?? r.lastClose ?? null, closeDate: t?.closeDate || null };
    }));
    let lastUpdated = null;
    const list = stocks.map((s, i) => {
      const a = recs[i];
      if (a?.generatedAt && (!lastUpdated || a.generatedAt > lastUpdated)) lastUpdated = a.generatedAt;
      return {
        ...s,
        call: a?.call || null,
        trend: a?.trend || null,
        lastClose: a?.lastClose ?? null,
        generatedAt: a?.generatedAt || null,
        fresh: !!a && (a.base || a.cycleId === meta.cycleId),
        updated: !!a?.updatedAt && Date.now() - Date.parse(a.updatedAt) < 10 * 86400000,
      };
    });
    return json({
      version: env.APP_VERSION,
      stocks: list,
      maxStocks: Number(env.MAX_STOCKS || 30),
      publicSearch: env.PUBLIC_SEARCH === "true" && env.PAUSED !== "true",
      aiEnabled: env.PAUSED !== "true",
      cycle: { id: meta.cycleId || null, startedAt: meta.cycleStartedAt || null, done: !!meta.done },
      lastUpdated,
    });
  }

  let mm;
  if ((mm = p.match(/^\/api\/stock\/([^/]+)$/)) && m === "GET") {
    const sym = decodeURIComponent(mm[1]).toUpperCase();
    const stocks = await getStocks(env);
    const stock = stocks.find((s) => s.symbol === sym) || { symbol: sym, name: sym, market: sym.endsWith(".SI") ? "SG" : "US", currency: sym.endsWith(".SI") ? "SGD" : "USD" };
    const a = await bestRecord(env, stock);
    if (!a) return json({ status: "pending", symbol: sym }, 404);
    return json(await enrich(a, sym));
  }

  if ((mm = p.match(/^\/api\/quote\/([^/]+)$/)) && m === "GET") {
    const sym = decodeURIComponent(mm[1]).toUpperCase();
    if (!SYMBOL_RE.test(sym)) return err("bad symbol");
    const cache = caches.default;
    const ck = new Request(`https://bagz-cache/quote/${sym}`);
    const hit = await cache.match(ck);
    if (hit) return hit;
    try {
      const t = await getTechnicals(sym);
      const res = json({ symbol: sym, close: t.close, closeDate: t.closeDate, trend: t.trend, currency: t.currency, spark: t.spark,
        high52w: t.high52w, low52w: t.low52w, chg1m: t.chg1m }, 200, { "cache-control": "public, max-age=1800" });
      await cache.put(ck, res.clone());
      return res;
    } catch (e) {
      return err("quote unavailable", 502);
    }
  }

  if (p === "/api/ideas" && m === "GET") {
    return json({ asOf: IDEAS_AS_OF, method: IDEAS_METHOD, ideas: IDEAS });
  }

  if (p === "/api/volatility" && m === "GET") {
    return json({ asOf: VOL_AS_OF, definitions: VOL_DEFINITIONS, picks: VOL_PICKS, runnersUp: VOL_RUNNERS_UP, sources: VOL_SOURCES,
      watchlist: Object.values(PRICE_SNAPSHOT).filter((t) => t.vol).map((t) => ({ symbol: t.symbol, close: t.close, ...t.vol })).sort((a, b) => b.hv60 - a.hv60) });
  }

  if (p === "/api/resolve" && m === "GET") {
    const q = (url.searchParams.get("q") || "").trim().slice(0, 40);
    if (q.length < 1) return err("query required");
    try {
      return json({ results: await resolveSymbol(q) });
    } catch (e) {
      return err("symbol search unavailable", 502);
    }
  }

  if (p === "/api/search" && m === "POST") {
    const body = await req.json().catch(() => ({}));
    const sym = String(body.symbol || "").toUpperCase().trim();
    if (!SYMBOL_RE.test(sym)) return err("pick a valid ticker");
    const stocks = await getStocks(env);
    const inList = stocks.find((s) => s.symbol === sym);
    const cached = await env.BAGZ.get(`a:${sym}`, "json");
    if (cached && (inList || Date.now() - Date.parse(cached.generatedAt) < SEARCH_CACHE_MS)) return json(cached);

    const admin = await isAdmin(req, env);
    if (!admin && env.PUBLIC_SEARCH !== "true") return err("Search is turned off. Only the admin can request new analyses.", 403);
    if (!admin) {
      const day = sgtDate();
      const ipKey = `rl:ip:${ipOf(req)}:${day}`;
      const gKey = `rl:g:${day}`;
      const [ipN, gN] = await Promise.all([env.BAGZ.get(ipKey), env.BAGZ.get(gKey)]);
      if (Number(ipN || 0) >= 5) return err("Daily search limit reached (5 new analyses per day). Try again tomorrow.", 429);
      if (Number(gN || 0) >= Number(env.PUBLIC_SEARCH_DAILY_LIMIT || 40)) return err("Bagz has hit today's search budget. Try again tomorrow.", 429);
      await Promise.all([bump(env, ipKey, 90000), bump(env, gKey, 90000)]);
    }
    const stock = inList || {
      symbol: sym,
      name: clean(body.name, 60) || sym,
      market: sym.endsWith(".SI") ? "SG" : (["SG", "US", "OTHER"].includes(body.market) ? body.market : "US"),
      exchange: clean(body.exchange, 20),
      currency: sym.endsWith(".SI") ? "SGD" : clean(body.currency, 5) || "USD",
    };
    try {
      const meta = await getMeta(env);
      const rec = await withLock(env, sym, () => generateOne(env, stock, inList ? meta.cycleId : `search-${sgtDate()}`));
      return json(rec);
    } catch (e) {
      return err(e.code === 409 ? "Analysis for this stock is already being generated – check back in a few minutes." : `Generation failed: ${e.message}`, e.code || 502);
    }
  }

  // ---- admin ----
  if (p === "/api/admin/login" && m === "POST") {
    const ip = ipOf(req);
    const lfKey = `lf:${ip}`;
    if (Number((await env.BAGZ.get(lfKey)) || 0) >= 5) return err("Too many attempts. Wait 15 minutes.", 429);
    const body = await req.json().catch(() => ({}));
    const emailOk = String(body.email || "").trim().toLowerCase() === String(env.ADMIN_EMAIL).toLowerCase();
    const pwOk = env.ADMIN_PASSWORD ? await safeEqual(String(body.password || ""), env.ADMIN_PASSWORD) : false;
    if (!emailOk || !pwOk) {
      await bump(env, lfKey, 900);
      return err("Invalid credentials", 401);
    }
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    const tok = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
    await env.BAGZ.put(`sess:${tok}`, JSON.stringify({ email: env.ADMIN_EMAIL, at: Date.now() }), { expirationTtl: 7 * 86400 });
    return json({ token: tok, email: env.ADMIN_EMAIL });
  }

  if (p.startsWith("/api/admin/")) {
    if (!(await isAdmin(req, env))) return err("Unauthorized", 401);

    if (p === "/api/admin/me") return json({ ok: true, email: env.ADMIN_EMAIL });

    if (p === "/api/admin/logout" && m === "POST") {
      const tok = (req.headers.get("authorization") || "").slice(7);
      await env.BAGZ.delete(`sess:${tok}`);
      return json({ ok: true });
    }

    if (p === "/api/admin/stocks" && m === "PUT") {
      const body = await req.json().catch(() => ({}));
      const max = Number(env.MAX_STOCKS || 30);
      if (!Array.isArray(body.stocks) || body.stocks.length < 1) return err("stocks array required");
      if (body.stocks.length > max) return err(`Maximum ${max} stocks`);
      const seen = new Set();
      const out = [];
      for (const s of body.stocks) {
        const symbol = String(s.symbol || "").toUpperCase().trim();
        if (!SYMBOL_RE.test(symbol)) return err(`Invalid symbol: ${symbol || "(blank)"}`);
        if (seen.has(symbol)) return err(`Duplicate symbol: ${symbol}`);
        seen.add(symbol);
        const market = ["US", "SG", "OTHER"].includes(s.market) ? s.market : symbol.endsWith(".SI") ? "SG" : "US";
        out.push({
          symbol,
          name: clean(s.name, 60) || symbol,
          market,
          exchange: clean(s.exchange, 20),
          currency: clean(s.currency, 5) || (market === "SG" ? "SGD" : "USD"),
        });
      }
      await env.BAGZ.put("cfg:stocks", JSON.stringify(out));
      // New names join the current cycle automatically: reopen it so the cron fills them in.
      const meta = await getMeta(env);
      if (meta.cycleId && meta.done) { meta.done = false; await putMeta(env, meta); }
      return json({ ok: true, stocks: out });
    }

    if (p === "/api/admin/reset-stocks" && m === "POST") {
      await env.BAGZ.delete("cfg:stocks");
      return json({ ok: true, stocks: DEFAULT_STOCKS });
    }

    if (p === "/api/admin/status" && m === "GET") {
      const [stocks, meta] = await Promise.all([getStocks(env), getMeta(env)]);
      const pending = meta.cycleId ? await pendingFor(env, stocks, meta) : stocks;
      const nxt = nextSlot(env);
      return json({ meta, pending: pending.map((s) => s.symbol), total: stocks.length, model: env.MODEL, hasKey: !!env.ANTHROPIC_API_KEY,
        paused: env.PAUSED === "true", nextRun: nxt ? new Date(nxt).toISOString() : null, everyDays: Number(env.SCHEDULE_EVERY_DAYS || 14) });
    }

    if (p === "/api/admin/new-cycle" && m === "POST") {
      const meta = { cycleId: `${sgtDate()}-m${Date.now().toString(36)}`, cycleStartedAt: Date.now(), source: "manual", done: false, fails: {} };
      await putMeta(env, meta);
      const stocks = await getStocks(env);
      return json({ ok: true, meta, pending: stocks.map((s) => s.symbol) });
    }

    if (p === "/api/admin/generate" && m === "POST") {
      const body = await req.json().catch(() => ({}));
      const sym = String(body.symbol || "").toUpperCase();
      const stocks = await getStocks(env);
      const stock = stocks.find((s) => s.symbol === sym);
      if (!stock) return err("symbol not in list");
      const meta = await getMeta(env);
      try {
        const rec = await withLock(env, sym, () => generateOne(env, stock, meta.cycleId || sgtDate()));
        return json({ ok: true, symbol: sym, call: rec.call, trend: rec.trend });
      } catch (e) {
        return err(e.code === 409 ? "already generating" : e.message, e.code || 502);
      }
    }
  }

  return err("Not found", 404);
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(req, env, url);
      } catch (e) {
        console.log("api error", e.stack || e.message);
        return err("Server error", 500);
      }
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(tick(env));
  },
};

export { currentSlot, nextSlot };
