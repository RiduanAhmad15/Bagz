// Bagz v2.6.0 – "Volatility radar": 5 volatile US-listed stocks under $50.
// Screen re-run 21 Dec 2026 on daily Yahoo data to the close of Fri 18 Dec 2026 (scripts/refresh-prices.mjs, data/screen.json).
// Universe: ~100 liquid, high-beta US names (AI infrastructure, crypto miners, quantum, space, EV, fintech, biotech, miners).
// Rules: price $5–$50, 20-day average volume ≥ 5M shares, ranked by 60-day historical volatility, at most two names per
// theme. Sub-$5 and thinly traded names were excluded: they top raw volatility rankings, but they're hard to trade safely.
// IV comes from published options data (Unusual Whales / MarketChameleon), so its date is shown with each figure.
import { RADAR_DATE, RADAR_PRICES } from "./radar-prices.js";

// Screen date stays fixed; prices and stats below are refreshed by scripts/refresh-prices.mjs.
export const VOL_AS_OF = RADAR_DATE;

export const VOL_DEFINITIONS = [
  { term: "Historical volatility (HV)", text: "How much the price has actually moved in the past: the annualised standard deviation of daily returns. HV20 looks back about a month, HV60 about three months. 100% means daily moves of roughly ±6% are normal." },
  { term: "Average True Range (ATR)", text: "The typical size of one day's price range, averaged over 14 trading days, including overnight gaps. It measures how far the price moves, not which way. Traders use multiples of it to place stops." },
  { term: "Beta", text: "How the stock has moved relative to the overall market (S&P 500) over the past year. Above 1 means it has tended to swing more than the market; below 1, less. It says nothing about stock-specific news." },
  { term: "Implied volatility (IV)", text: "The volatility that options prices imply traders expect over the life of the option. It's a market estimate, not a forecast, and it rises before big events like earnings." },
];

const BASE_PICKS = [
  {
    symbol: "CIFR", name: "Cipher Digital (Cipher Mining)", theme: "Bitcoin miner → AI hosting", exchange: "Nasdaq",
    iv: "~181% (dated)", ivNote: "Nearest expiry on 6 Nov; no December reading found (MarketChameleon)",
    why: "Still the highest 60-day volatility among liquid stocks under $50 (~129%). It's about 74% below its 52-week high and now trades on its AI data-centre leases rather than Bitcoin. It rose last week after the Texas grid operator gave final classifications to two of its sites, though Wells Fargo cut its target to $10 from $15.",
  },
  {
    symbol: "IREN", name: "IREN Ltd", theme: "Bitcoin miner → AI cloud", exchange: "Nasdaq",
    iv: "127.4% (dated)", ivNote: "Options that expired 11 Dec; IV rank 58.6 (Unusual Whales)",
    why: "The widest daily ranges here (ATR ~12.5% of the price) and beta near 4. It's down ~70% in three months on worries about funding its AI cloud build-out. Its first managed AI cloud capacity has now gone live in British Columbia, but Cantor cut its target on 21 Dec.",
  },
  {
    symbol: "RGTI", name: "Rigetti Computing", theme: "Quantum computing", exchange: "Nasdaq",
    iv: "n/a", ivNote: "No recent reading found; use HV as the guide",
    why: "Jumped 17% on 18 Dec and is up ~59% in a month, bouncing from a $6.87 low on 25 Nov. It's still down ~51% over a year. Sector mood drives it more than company news.",
  },
  {
    symbol: "IONQ", name: "IonQ", theme: "Quantum computing", exchange: "NYSE",
    iv: "93.1% (dated)", ivNote: "Options that expired 11 Dec; IV rank 33.4 (Unusual Whales)",
    why: "The most liquid quantum stock. It gained 11% on 18 Dec and ~56% in a month, helped by the US NSA's warning about post-quantum encryption. Quarterly revenue reached $174M, but operating losses ($433M) and dilution are heavy.",
  },
  {
    symbol: "LUNR", name: "Intuitive Machines", theme: "Space & lunar infrastructure", exchange: "Nasdaq",
    iv: "n/a", ivNote: "No recent reading found; use HV as the guide",
    why: "New in the top 5: CoreWeave closed above the $50 limit, and this is the next-highest name from a new theme (60-day HV ~107%). It has record revenue and a $1.87B backlog, but it's about 77% below its 52-week high because of share issuance and unresolved internal-control weaknesses.",
  },
];

// Overlay the latest refreshed prices/volatility stats on the curated picks.
export const VOL_PICKS = BASE_PICKS.map((p) => {
  const r = RADAR_PRICES[p.symbol];
  if (!r) return p;
  const { maxDD1y, closeDate, days, ...rest } = r;
  return { ...p, ...rest, maxDD: maxDD1y ?? p.maxDD };
});

export const VOL_RUNNERS_UP = [
  { symbol: "ASTS", note: "AST SpaceMobile, HV60 ~109%: a ~17% jump on 21 Dec lifted it just above LUNR. It would take the fifth spot if the ranking holds at the next screen." },
  { symbol: "CRWV", note: "CoreWeave, HV60 ~124%: dropped from the top 5 because it closed at $55.51 on 18 Dec, above the $50 limit. Cantor raised its target to $104 on 21 Dec." },
  { symbol: "APLD / WULF", note: "Applied Digital (HV60 ~116%) and TeraWulf (~113%): excluded because two AI data-centre names are already in." },
  { symbol: "CLSK / MARA", note: "CleanSpark (HV60 ~113%) and MARA (~105%): around the $5 minimum, and the crypto-miner slots are taken." },
  { symbol: "NBIS", note: "Nebius, HV60 ~128%, but priced well above $50 (~$106)." },
];

export const VOL_SOURCES = [
  { title: "Unusual Whales – IREN volatility", url: "https://unusualwhales.com/stock/IREN/volatility" },
  { title: "MarketChameleon – CIFR option chain", url: "https://marketchameleon.com/Overview/CIFR/OptionChain/" },
  { title: "Kalkine – AI cloud stocks rally; CIFR and IREN news (18 Dec)", url: "https://kalkine.com/news/artificial-intelligence/ai-cloud-stocks-roar-back-from-a-funding-scare-as-coreweave-nebius-and-iren-rally" },
  { title: "FourWeekMBA – Cantor lifts CoreWeave, cuts peers (21 Dec)", url: "https://fourweekmba.com/ai-cantor-lifts-coreweave-to-104-cuts-nebius-and-12-peers/" },
  { title: "Gotrade – IonQ up 11% (18 Dec)", url: "https://www.heygotrade.com/en/news/ionq-ionq-stock-news-december-21-2026/" },
  { title: "24/7 Wall St. – Intuitive Machines after a 67% fall", url: "https://247wallst.com/investing/2026/12/16/intuitive-machines-cratered-by-67-over-6-months-this-respected-sell-side-firm-predicts-it-will-quadruple-and-then-some/" },
  { title: "Unusual Whales – IONQ volatility", url: "https://unusualwhales.com/stock/IONQ/volatility" },
  { title: "Finviz – Quantum names: UK contracts, NSA rally", url: "https://finviz.com/news/431343/quantum-names-form-bullish-cup-with-handles-stocks-to-watch" },
  { title: "Motley Fool – Why IREN stock is falling again", url: "https://fool.com/investing/2026/12/11/why-iren-stock-is-falling-again?.tsrc=rss" },
];
