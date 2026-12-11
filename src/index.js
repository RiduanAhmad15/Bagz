// Bagz v1.6.2 – Cloudflare Worker: API + admin-run generation.
// Every deploy ships a snapshot of saved analyses (seed.json) and fills live price/trend from
// free market data, so the watchlist is populated without spending API credits. Claude is
// only called when the admin runs generation (or search, if PUBLIC_SEARCH is on).
import { DEFAULT_STOCKS } from "./stocks.js";
import SEED from "./seed.json";
import { getTechnicals, resolveSymbol } from "./market.js";
import { buildUserPrompt, callClaude } from "./prompt.js";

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

async function getStocks(env) {
  return (await env.BAGZ.get("cfg:stocks", "json")) || DEFAULT_STOCKS;
}
// Saved analysis for a symbol: the live KV record, else the snapshot bundled with this deploy.
async function getRecord(env, sym) {
  const rec = await env.BAGZ.get(`a:${sym}`, "json");
  if (rec) return rec;
  return SEED[sym] ? { ...SEED[sym], snapshot: true } : null;
}

// Free price data + rules-based trend (no Claude call), cached at the edge for 30 minutes.
async function quoteCached(sym) {
  const cache = caches.default;
  const ck = new Request(`https://bagz-cache/tech/${encodeURIComponent(sym)}`);
  const hit = await cache.match(ck);
  if (hit) return hit.json();
  const t = await getTechnicals(sym);
  await cache.put(ck, new Response(JSON.stringify(t), { headers: { "cache-control": "public, max-age=1800", "content-type": "application/json" } }));
  return t;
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
// ignoreFails: the admin's manual runs retry stocks that hit the 3-failure cap.
async function pendingFor(env, stocks, meta, ignoreFails = false) {
  const recs = await Promise.all(stocks.map((s) => getRecord(env, s.symbol)));
  const fails = meta.fails || {};
  return stocks.filter((s, i) => (!recs[i] || recs[i].cycleId !== meta.cycleId) && (ignoreFails || (fails[s.symbol] || 0) < 3));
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
    const [recs, live] = await Promise.all([
      Promise.all(stocks.map((s) => getRecord(env, s.symbol))),
      Promise.all(stocks.map((s) => quoteCached(s.symbol).catch(() => null))),
    ]);
    let lastUpdated = null;
    const list = stocks.map((s, i) => {
      const a = recs[i], q = live[i];
      if (a?.generatedAt && (!lastUpdated || a.generatedAt > lastUpdated)) lastUpdated = a.generatedAt;
      return {
        ...s,
        call: a?.call || null,
        trend: q?.trend || a?.trend || null,
        lastClose: q?.close ?? a?.lastClose ?? null,
        closeDate: q?.closeDate || a?.closeDate || null,
        chg1m: q?.chg1m ?? null,
        generatedAt: a?.generatedAt || null,
        aiReady: !!a,
        fresh: !!a && a.cycleId === meta.cycleId,
      };
    });
    return json({
      version: env.APP_VERSION,
      stocks: list,
      maxStocks: Number(env.MAX_STOCKS || 30),
      publicSearch: env.PUBLIC_SEARCH === "true",
      cycle: { id: meta.cycleId || null, startedAt: meta.cycleStartedAt || null, done: !!meta.done },
      lastUpdated,
    });
  }

  let mm;
  if ((mm = p.match(/^\/api\/stock\/([^/]+)$/)) && m === "GET") {
    const sym = decodeURIComponent(mm[1]).toUpperCase();
    const a = await getRecord(env, sym);
    if (!a) return json({ status: "pending", symbol: sym }, 404);
    // Research-session records ship without price history: attach the free live technicals.
    if (!a.technicalData && SYMBOL_RE.test(sym)) {
      try { a.technicalData = await quoteCached(sym); a.liveTechnicals = true; } catch { /* stay without */ }
    }
    return json(a);
  }

  if ((mm = p.match(/^\/api\/quote\/([^/]+)$/)) && m === "GET") {
    const sym = decodeURIComponent(mm[1]).toUpperCase();
    if (!SYMBOL_RE.test(sym)) return err("bad symbol");
    try {
      const t = await quoteCached(sym);
      return json({ symbol: sym, close: t.close, closeDate: t.closeDate, trend: t.trend, currency: t.currency, exchange: t.exchange,
        spark: t.spark, high52w: t.high52w, low52w: t.low52w, chg1w: t.chg1w, chg1m: t.chg1m, chg3m: t.chg3m, chg1y: t.chg1y,
        rsi14: t.rsi14, sma50: t.sma50, sma200: t.sma200 }, 200, { "cache-control": "public, max-age=1800" });
    } catch (e) {
      return err("quote unavailable", 502);
    }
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
    const cached = await getRecord(env, sym);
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
      const pending = meta.cycleId ? await pendingFor(env, stocks, meta, true) : stocks;
      const nxt = nextSlot(env);
      return json({ meta, pending: pending.map((s) => s.symbol), total: stocks.length, model: env.MODEL, hasKey: !!env.ANTHROPIC_API_KEY,
        paused: env.PAUSED === "true", nextRun: nxt ? new Date(nxt).toISOString() : null, everyDays: Number(env.SCHEDULE_EVERY_DAYS || 14) });
    }

    // Download every saved analysis as seed.json, to bundle into the next deploy.
    if (p === "/api/admin/snapshot" && m === "GET") {
      const stocks = await getStocks(env);
      const recs = await Promise.all(stocks.map((s) => getRecord(env, s.symbol)));
      const out = {};
      recs.forEach((r, i) => {
        if (!r) return;
        const { usage, snapshot, ...rest } = r;
        out[stocks[i].symbol] = rest;
      });
      return json(out, 200, { "content-disposition": 'attachment; filename="seed.json"' });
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
