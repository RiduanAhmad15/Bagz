// Bagz v2.4.1 – "Volatility radar": 5 volatile US-listed stocks under $50.
// Screen run 17 Dec 2026 on daily Yahoo data to the close of Wed 16 Dec 2026 (scripts/refresh-prices.mjs, data/screen.json).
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
    why: "The highest 60-day volatility among liquid stocks under $50 (~125%), with ~49M shares a day. It's 78% below its 52-week high and now trades on its AI data-centre leases rather than Bitcoin. It swings with every AI-financing headline.",
  },
  {
    symbol: "IREN", name: "IREN Ltd", theme: "Bitcoin miner → AI cloud", exchange: "Nasdaq",
    iv: "127.4%", ivNote: "Options expiring 11 Dec; IV rank 58.6 (Unusual Whales)",
    why: "The biggest daily ranges here: ATR ~15% of the price, and beta ~4. It's down ~72% in three months as investors worry about a roughly $6B funding gap for its AI cloud build-out.",
  },
  {
    symbol: "CRWV", name: "CoreWeave", theme: "AI cloud (neocloud)", exchange: "Nasdaq",
    iv: "138.0%", ivNote: "Options expiring 4 Dec; IV rank 86 (Unusual Whales)",
    why: "Back under $50 after a 41% three-month drop. Options are pricing very large moves (IV rank near the top of its range). Debt-funded GPU spending and customer concentration make it a pure bet on AI demand.",
  },
  {
    symbol: "IONQ", name: "IonQ", theme: "Quantum computing", exchange: "NYSE",
    iv: "93.1%", ivNote: "Options expiring 11 Dec; IV rank 33.4 (Unusual Whales)",
    why: "The most liquid quantum stock. It jumped 20% on the NSA post-quantum advisory (3 Dec), won UK quantum contracts, and swings with every sector headline.",
  },
  {
    symbol: "RGTI", name: "Rigetti Computing", theme: "Quantum computing", exchange: "Nasdaq",
    iv: "n/a", ivNote: "No recent reading found; use HV as the guide",
    why: "Second quantum pick (60-day HV ~102%, beta ~3.5). Up ~15% in a month after UK contract wins and the 3 Dec sector rally, but still down ~54% over a year.",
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
  { symbol: "APLD / WULF", note: "Applied Digital (HV60 ~115%) and TeraWulf (~112%): excluded as a third and fourth AI data-centre name." },
  { symbol: "LUNR", note: "Intuitive Machines, HV60 ~101%, ~$8.6: the most volatile space name under $50." },
  { symbol: "NBIS", note: "Nebius, HV60 ~127%, but priced above $50 (~$93)." },
  { symbol: "CLSK / MARA / EOSE", note: "Very high volatility, but priced under $5." },
];

export const VOL_SOURCES = [
  { title: "Unusual Whales – IREN volatility", url: "https://unusualwhales.com/stock/IREN/volatility" },
  { title: "MarketChameleon – CIFR option chain", url: "https://marketchameleon.com/Overview/CIFR/OptionChain/" },
  { title: "Unusual Whales – CRWV volatility", url: "https://unusualwhales.com/stock/CRWV/volatility" },
  { title: "Unusual Whales – IONQ volatility", url: "https://unusualwhales.com/stock/IONQ/volatility" },
  { title: "Finviz – Quantum names: UK contracts, NSA rally", url: "https://finviz.com/news/431343/quantum-names-form-bullish-cup-with-handles-stocks-to-watch" },
  { title: "Motley Fool – Why IREN stock is falling again", url: "https://fool.com/investing/2026/12/11/why-iren-stock-is-falling-again?.tsrc=rss" },
];
