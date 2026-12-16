// Bagz v2.3.0 – "Volatility radar": 5 volatile US-listed stocks under $200.
// Screen run 15 Dec 2026 on daily Yahoo data to the close of Mon 14 Dec 2026.
// Universe: ~60 liquid, high-beta US names (AI infrastructure, crypto miners, quantum, space, EV, fintech, biotech)
// plus the Bagz watchlist. Rules: price $5–$200, 20-day average volume ≥ 5M shares, ranked by 60-day historical
// volatility, at most two names per theme. Sub-$5 and thinly traded names were excluded: they top raw volatility
// rankings, but they're hard to trade safely.
// IV comes from published options data (Unusual Whales / OptionCharts), so its date is shown with each figure.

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
    symbol: "IREN", name: "IREN Ltd", theme: "Bitcoin miner → AI cloud", exchange: "Nasdaq",
    close: 11.54, hv20: 149.6, hv60: 123.3, hv1y: 112.1, atr14: 1.93, atrPct: 16.8, beta: 4.06,
    iv: "127.4%", ivNote: "Options expiring 11 Dec; IV rank 58.6 (Unusual Whales)",
    avgVolM: 84.4, maxDD: -83.0, chg1m: -40.8, chg3m: -72.3, high52w: 70.71, low52w: 11.07,
    why: "The most volatile of the five by short-term HV and ATR. It has fallen 72% in three months and sits just above its 52-week low. Beta ~4: on a 1% market day it has typically moved about 4%.",
  },
  {
    symbol: "NBIS", name: "Nebius Group", theme: "AI cloud (neocloud)", exchange: "Nasdaq",
    close: 84.40, hv20: 145.7, hv60: 126.2, hv1y: 116.5, atr14: 12.45, atrPct: 14.8, beta: 4.12,
    iv: "115.5%", ivNote: "Options expiring 11 Dec; IV rank 33.5 (Unusual Whales)",
    avgVolM: 29.4, maxDD: -71.6, chg1m: -34.4, chg3m: -59.3, high52w: 299.86, low52w: 73.52,
    why: "Highest 60-day HV of the five and the highest beta (~4.1). The shares fell from about $300 to the mid-$80s as AI-spending worries hit high-growth GPU clouds. A typical day's range is ~$12.",
  },
  {
    symbol: "CIFR", name: "Cipher Digital (Cipher Mining)", theme: "Bitcoin miner → AI hosting", exchange: "Nasdaq",
    close: 6.41, hv20: 128.4, hv60: 124.8, hv1y: 113.8, atr14: 0.90, atrPct: 14.0, beta: 3.53,
    iv: "~181% (dated)", ivNote: "Nearest expiry on 6 Nov; no December reading found (MarketChameleon)",
    avgVolM: 49.7, maxDD: -81.4, chg1m: -10.4, chg3m: -57.5, high52w: 30.14, low52w: 4.89,
    why: "Very high and steady HV (~125% over 1 and 3 months) on heavy volume (~50M shares a day). It's 79% below its 52-week high and is being priced as an AI data-centre landlord rather than just a miner.",
  },
  {
    symbol: "CRWV", name: "CoreWeave", theme: "AI cloud (neocloud)", exchange: "Nasdaq",
    close: 39.55, hv20: 129.5, hv60: 117.6, hv1y: 103.0, atr14: 5.28, atrPct: 13.4, beta: 3.64,
    iv: "138.0%", ivNote: "Options expiring 4 Dec; IV rank 86 (Unusual Whales)",
    avgVolM: 58.5, maxDD: -71.4, chg1m: -30.1, chg3m: -51.1, high52w: 138.25, low52w: 37.40,
    why: "IV rank near the top of its 1-year range, so options are pricing big moves. The stock sits just above its 52-week low and fell 11–12% on 4 Dec alone. Heavy debt-funded GPU spending makes it very sensitive to AI sentiment.",
  },
  {
    symbol: "IONQ", name: "IonQ", theme: "Quantum computing", exchange: "NYSE",
    close: 28.40, hv20: 119.5, hv60: 104.0, hv1y: 94.5, atr14: 2.89, atrPct: 10.2, beta: 3.30,
    iv: "93.1%", ivNote: "Options expiring 11 Dec; IV rank 33.4 (Unusual Whales). 30-day IV 96.3% on 3 Dec (OptionCharts)",
    avgVolM: 31.2, maxDD: -71.3, chg1m: -8.0, chg3m: -23.4, high52w: 73.65, low52w: 20.28,
    why: "The most liquid quantum name. It swings with the whole quantum group (D-Wave, Rigetti, Pasqal, Horizon) on sector headlines, such as the 3 Dec post-quantum encryption rally.",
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
  { symbol: "APLD", note: "Applied Digital, HV60 114%. Excluded: third AI data-centre/miner name." },
  { symbol: "WULF", note: "TeraWulf, HV60 109%. Excluded: third AI data-centre/miner name." },
  { symbol: "RGTI", note: "Rigetti, HV60 101%. Second quantum name, just below IONQ." },
  { symbol: "LAES / INO / RCAT", note: "Even higher HV (130–268%), but priced under $5." },
];

export const VOL_SOURCES = [
  { title: "Unusual Whales – IREN volatility", url: "https://unusualwhales.com/stock/IREN/volatility" },
  { title: "Unusual Whales – NBIS volatility", url: "https://unusualwhales.com/stock/NBIS/volatility" },
  { title: "MarketChameleon – CIFR option chain", url: "https://marketchameleon.com/Overview/CIFR/OptionChain/" },
  { title: "Unusual Whales – CRWV volatility", url: "https://unusualwhales.com/stock/CRWV/volatility" },
  { title: "Unusual Whales – IONQ volatility", url: "https://unusualwhales.com/stock/IONQ/volatility" },
  { title: "OptionCharts – IONQ overview", url: "https://optioncharts.io/options/IONQ" },
];
