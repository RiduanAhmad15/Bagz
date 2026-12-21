// Bagz v2.6.0 – "Stocks to consider adding": 5 US-listed stocks under $50 that could join the watchlist.
// Researched 17 Dec 2026, re-checked 21 Dec 2026; prices/technicals overlaid from src/radar-prices.js (refreshed by scripts/refresh-prices.mjs).
// Screen: price under $50, liquid (≥ 5M shares/day), profitable or close to it, growing, with recent analyst support,
// and not a duplicate of a theme the watchlist already holds. One pick per theme for diversity.

import { RADAR_DATE, RADAR_PRICES } from "./radar-prices.js";

export const IDEAS_AS_OF = RADAR_DATE;

export const IDEAS_METHOD = "Picked from ~100 liquid US stocks under $50. We looked for real revenue growth, profits (or a clear path to them), recent analyst support and a valuation that has come down. Then we kept one stock per theme so the five add something different to your 28. These are ideas to research, not buy signals.";

const BASE_IDEAS = [
  {
    symbol: "HPE", name: "Hewlett Packard Enterprise", theme: "AI servers & networking", exchange: "NYSE", fit: "Adds a profitable AI-infrastructure name with a dividend",
    why: [
      "Record fiscal Q4: revenue up ~50% to $14.5B, and EPS of $1.43 beat the ~$1.29 estimate.",
      "Raised its fiscal 2027 outlook: revenue up 27–35% (up to ~$63B), adjusted EPS up to $5.35, and ~$5.5B free cash flow.",
      "Pays a $0.17 quarterly dividend and has added $5B to its buyback (about $7.3B authorised in total).",
      "About 34% below its 52-week high, it trades at roughly 9× the top of its 2027 EPS guidance.",
    ],
    risks: "AI deals carry thinner margins, and the shares fell after the Q1 guide. It moves with the AI-spending mood (beta ~2.4).",
    analyst: "Results beat consensus across revenue, EPS and cash flow (S&P Global).",
    sources: [
      { title: "S&P Global – HPE Q4 FY2026 review", url: "https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/hewlett-packard-enterprise-q4-2026-earnings-review-and-outlook" },
      { title: "Earnings Whispers – HPE beats and raises FY27", url: "https://www.earningswhispers.com/article/HPE/r3014" },
    ],
  },
  {
    symbol: "NU", name: "Nu Holdings (Nubank)", theme: "Latin America digital bank", exchange: "NYSE", fit: "Adds a fast-growing, profitable fintech outside the US",
    why: [
      "Record quarter: revenue of $6.26B, up 37% FX-neutral, beating the $5.96B estimate, with a 32% return on equity.",
      "Doubled its buyback to $2B, running through December 2027.",
      "Needham reiterated Buy with a $19 target (10 Dec); Goldman Sachs reaffirmed Buy at $21.",
      "Down ~33% from its January high, so the valuation has reset.",
    ],
    risks: "Brazilian politics, currency swings and credit quality. The stock is still in a downtrend below its 200-day average.",
    analyst: "Consensus Buy (19 Buy, 3 Hold, 1 Sell on Investing.com); average target ~$18.",
    sources: [
      { title: "MarketBeat – Nu doubles its buyback", url: "https://marketbeat.com/articles/nu-holdings-doubles-its-buyback-but-can-it-overcome-brazils-political-risks" },
      { title: "TIKR – Needham sees 52% upside", url: "https://www.tikr.com/blog/could-nu-holdings-actually-climb-52-or-is-needham-totally-wrong" },
    ],
  },
  {
    symbol: "SOFI", name: "SoFi Technologies", theme: "US digital bank", exchange: "Nasdaq", fit: "A beaten-down US fintech that's still growing fast",
    why: [
      "Record Q3: revenue up 44% to $1.39B, net income up 73% to $241M, members up 35% to 17.1M.",
      "Down ~52% in 2026 because of rate hikes, not weak results. It trades near 13–15× its 2027 EPS guide of $0.90.",
      "BofA upgraded it to Neutral, saying the valuation is no longer stretched.",
    ],
    risks: "More rate hikes would hurt lending demand and margins. The trend is still down (RSI ~47, no longer oversold), so don't rush in.",
    analyst: "24/7 Wall St. model target $16.27; BofA Neutral after upgrading from Underperform.",
    sources: [
      { title: "TIKR – SoFi down 52% despite a record quarter", url: "https://www.tikr.com/blog/sofi-ceo-positioned-for-two-more-rate-hikes-the-stock-has-lost-52-in-2026" },
      { title: "24/7 Wall St. – SoFi profitability milestone", url: "https://247wallst.com/investing/2026/12/14/sofi-could-be-approaching-a-profitability-milestone-that-changes-its-valuation/" },
    ],
  },
  {
    symbol: "CMG", name: "Chipotle Mexican Grill", theme: "Restaurants (defensive growth)", exchange: "NYSE", fit: "A low-beta brand stock to balance the volatile names",
    why: [
      "Bernstein says management sees store traffic improving and investors may be pleasantly surprised by the 2027 outlook. The shares jumped ~7% on 9 Dec.",
      "Rolled out an AI kitchen tool that forecasts demand nationwide.",
      "P/E has fallen to ~30 from a five-year median of ~51, and the stock is up ~31% from its 52-week low.",
    ],
    risks: "A weak consumer and the February guidance could disappoint. Analysts already expect ~21% EPS growth in 2027.",
    analyst: "Bernstein constructive after its HQ visit; beta ~0.5 against the market.",
    sources: [
      { title: "TIKR – Chipotle soars 6% on Bernstein note", url: "https://www.tikr.com/blog/chipotle-soars-6-on-bullish-bernstein-note-2027-outlook-could-leave-investors-pleasantly-surprised" },
      { title: "Trefis – What moved Chipotle on Monday", url: "https://www.trefis.com/stock/cmg/articles/635020/what-moved-chipotle-stock-on-monday/2026-12-15" },
    ],
  },
  {
    symbol: "CPNG", name: "Coupang", theme: "Asia e-commerce", exchange: "NYSE", fit: "Cheap e-commerce growth with improving momentum",
    why: [
      "Trades at only ~0.9× sales (vs ~3.2× for the S&P 500) while still growing revenue ~18%.",
      "Up ~26% in a month as it rebounds from its 52-week low, now above its 50- and 200-day averages.",
      "Expanding in Taiwan, with new businesses beyond Korean e-commerce.",
    ],
    risks: "Korean regulatory scrutiny, a past data breach and thin margins. RSI is above 70 after a fast run. Bernstein is negative, with an $11 target.",
    analyst: "Split after Q3: Barclays Overweight $32, BofA Buy $23, Mizuho Neutral $21, Bernstein Underperform $11.",
    sources: [
      { title: "StockAnalysis – CPNG target changes", url: "https://stockanalysis.com/stocks/cpng/" },
      { title: "Trefis – What moved Coupang stock", url: "https://www.trefis.com/stock/cpng/articles/632557/what-moved-coupang-stock/2026-12-09" },
      { title: "Nasdaq/Fool – Coupang growth opportunities", url: "https://www.nasdaq.com/articles/new-opportunities-could-boost-coupang-stock-2026" },
    ],
  },
];

export const IDEAS = BASE_IDEAS.map((p) => ({ ...p, ...(RADAR_PRICES[p.symbol] || {}) }));
