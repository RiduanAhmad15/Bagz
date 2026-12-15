// Bagz v2.3.0 – research updates layered on top of the base analyses in seed.js.
// Researched 15 Dec 2026 (news to the 14 Dec close and 15 Dec pre-market). Prices: close of Mon 14 Dec.
// Fields here override the base entry; extraWhy / extraCatalysts / extraRisks / extraSources are added to it.
// exitPlan (RBLX, VKTX) powers the "Exit strategy & volatility" block on the stock card.

export const UPDATE_DATE = "2026-12-15T15:00:00.000Z"; // 15 Dec 2026, 11:00 PM SGT

export const UPDATES = {
  VKTX: {
    headline: "Near its 52-week high on AbbVie takeover chatter; plan your exit before the rumour resolves",
    news: [
      { date: "9–10 Dec", text: "Shares jumped about 13% and then about 16% on unconfirmed reports that AbbVie jets had flown repeatedly to San Diego, where Viking is based. Neither company has commented." },
      { date: "10 Dec", text: "Director Charles Rowland Jr. sold 32,000 shares at about $40.29 (~$1.29M)." },
      { date: "13 Dec", text: "Up about 10.8% on the week. FlightTrace data cited three AbbVie jet landings in the San Diego area over 30 days." },
      { date: "14 Dec", text: "Closed at $39.69 (+4%), about 67% above its 27 Oct low of $23.82 and just under the $43.10 52-week high." },
    ],
    keyPoints: [
      "Up ~44% in a month and ~67% from the Oct low, all on takeover talk",
      "No confirmed bid: this is a binary event, and the price can gap either way",
      "Implied volatility not found; realised 60-day volatility is ~106%",
      "See Exit strategy below: trim near $41.7–43.1, trail a stop near $34",
    ],
    extraWhy: "Update, 15 Dec: Viking has moved from a fundamentals story to an event story. The shares are pricing in a meaningful chance of an AbbVie bid, but nothing is confirmed. Over the past 12 months insiders sold about $18M of stock and bought about $0.1M (GuruFocus). If a deal is announced, the upside is set by the offer price. If the rumour fades, the shares could slip back toward the $30–35 area, where the September offering was priced at $35. We keep the BUY with low conviction on the long-term VK2735 case, but anyone holding from lower prices should follow the exit plan below and lock in part of the gain.",
    extraRisks: [
      { risk: "Rumour unwind", scenario: "No bid materialises and the takeover premium fades, taking the shares back toward pre-rumour levels around $30–35.", warningSign: "A close back below the 20-day average (~$31.8) on rising volume.", severity: "High" },
    ],
    analystView: "MarketBeat: 1 Strong Buy, 9 Buy and 2 Hold ratings; average 12-month target about $93. Motley Fool (13 Dec) notes the rebound followed a $35 public offering.",
    extraSources: [
      { title: "Benzinga – VKTX nears 52-week high (14 Dec)", url: "https://www.benzinga.com/trading-ideas/movers/26/12/64139436/viking-therapeutics-stock-nears-52-week-high-after-sharp-rebound-from-lows-whats-going-on" },
      { title: "Yahoo Finance – VKTX gets lift from potential deal (13 Dec)", url: "https://finance.yahoo.com/markets/stocks/articles/viking-therapeutics-vktx-gets-powerful-025241502.html" },
      { title: "Motley Fool – Viking rebounded 41% (13 Dec)", url: "https://www.fool.com/investing/2026/12/13/viking-therapeutics-has-rebounded-41-in-recent-weeks-heres-my-honest-take-on-whether-the-stock-is-still-a-buy/" },
      { title: "GuruFocus – VKTX jumps on AbbVie speculation", url: "https://www.gurufocus.com/news/9248519/viking-therapeutics-vktx-jumps-10-on-abbvie-takeover-speculation" },
    ],
    exitPlan: {
      asOf: "Close 14 Dec 2026 ($39.69)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "101% / 106%", note: "Annualised. Twice its 1-year average of 71%" },
        { label: "ATR (14-day)", value: "$2.58 (6.5%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.09", note: "Most of its moves are company-specific, not market-driven" },
        { label: "Implied vol", value: "n/a", note: "No current reading found; last seen 56.8% (4 Nov, before the rally)" },
        { label: "Expected 1-month move", value: "±$12 (±31%)", note: "Estimated from 60-day HV, since IV is unavailable" },
        { label: "Max drawdown (1y)", value: "−42.5%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$41.7–43.1", why: "The 20-day high and the 52-week high, where sellers stepped in before." },
        { action: "Hold 1/3 for the event", level: "—", why: "Keep exposure in case a bid is confirmed; a deal would set a new price." },
        { action: "Trailing stop on the rest", level: "~$34.0", why: "3× ATR below the 20-day high (chandelier stop), close to the $35 offering price." },
        { action: "Exit trigger", level: "Close < $31.8", why: "Losing the 20-day average would signal the rumour premium is fading." },
      ],
      notes: [
        "Gap risk: a stop order will NOT protect you from an overnight gap. If the rumour is denied, the shares could open well below the stop.",
        "If a deal is announced at a fixed cash price, the shares usually trade just under the offer. Selling then avoids deal-break risk.",
        "Position sizing: at ~$6 risk per share to the stop, cap the position so a stop-out costs you no more than 1–2% of your portfolio.",
      ],
    },
  },

  RBLX: {
    headline: "Upgrade wave continues and ads launch, but it's overbought after a 37% month",
    news: [
      { date: "7–11 Dec", text: "BofA upgraded to Buy ($80); JPMorgan and Piper Sandler upgraded to Overweight ($80 / $86). The shares rallied ~21% in early December." },
      { date: "8–11 Dec", text: "CEO David Baszucki sold about $40M of stock under a pre-set trading plan. Insiders sold $85.6M over the past 12 months." },
      { date: "14 Dec", text: "Wedbush raised its target to $70 (Neutral) and Jefferies kept Sell ($45). Roblox said it will start pre-roll video ads on mobile from 15 Dec." },
      { date: "15 Dec", text: "Roth Capital raised its target to $85 from $54 (Buy). The stock opened near $69–71 after closing at $70.50 on 14 Dec." },
    ],
    keyPoints: [
      "Pre-roll video ads start rolling out on mobile from 15 Dec",
      "Targets range from $45 (Jefferies Sell) to $86 (Piper Buy)",
      "RSI ~74 and price ~22% above its 20-day average: stretched",
      "See Exit strategy below: trim at $74–80, trail a stop near $63.5",
    ],
    extraWhy: "Update, 15 Dec: the bull case now has two new legs: AI game-creation tools that refill the content pipeline, and a new advertising revenue stream from pre-roll video ads, rolling out on mobile from 15 Dec. Brokers have moved quickly (Roth raised to $85, Piper $86), but opinions are split, with Jefferies at Sell ($45) and TD Cowen at Hold ($40). The fundamentals haven't caught up yet: Q4 bookings are guided down 10–15%. We keep HOLD. For holders, the rally is a chance to take some profit and protect the rest with a trailing stop rather than add here.",
    extraCatalysts: [
      { event: "Video-ads rollout", timing: "From 15 Dec 2026", impact: "Positive", detail: "New revenue stream; early data will be watched in Q4 and Q1." },
    ],
    extraRisks: [
      { risk: "Momentum reversal", scenario: "A sharp rerating after a 37% one-month rally unwinds on soft holiday data or Q4 guidance.", warningSign: "A close below the 20-day average (~$57.7).", severity: "Medium" },
    ],
    analystView: "MarketBeat: 2 Strong Buy, 13 Buy, 12 Hold, 2 Sell. December targets: Piper $86, Roth $85, JPMorgan $80, BofA $80, Wedbush $70, Stifel $50, Jefferies $45, TD Cowen $40.",
    extraSources: [
      { title: "GuruFocus – Roblox launches pre-roll video ads (14 Dec)", url: "https://www.gurufocus.com/news/9255482/roblox-rblx-launches-preroll-video-ads-for-mobile-freetoplay-games" },
      { title: "Defense World – Wedbush raises target to $70", url: "https://www.defenseworld.net/2026/12/15/roblox-nyserblx-stock-price-target-raised-at-wedbush.html" },
      { title: "Google Finance – RBLX analyst ratings table", url: "https://www.google.com/finance/quote/RBLX:NYSE" },
      { title: "Massive – RBLX insider sales & key stats", url: "https://massive.com/quote/rblx" },
    ],
    exitPlan: {
      asOf: "Close 14 Dec 2026 ($70.50)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "69% / 76%", note: "Annualised. In line with its 1-year average of 76%" },
        { label: "ATR (14-day)", value: "$3.63 (5.2%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.54", note: "Tends to move ~1.5× the market" },
        { label: "Implied vol", value: "69.2%", note: "Options expiring 18 Dec (Unusual Whales); IV rank 34" },
        { label: "Expected 1-month move", value: "±$14 (±20%)", note: "From implied vol: price × IV × √(21/252)" },
        { label: "Max drawdown (1y)", value: "−59.4%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$74–75", why: "The 20-day high of $74.37 and the early-December resistance zone." },
        { action: "Trim 1/3", level: "$80–86", why: "The cluster of new analyst targets (BofA/JPM $80, Roth $85, Piper $86)." },
        { action: "Trailing stop on the rest", level: "~$63.5", why: "3× ATR below the 20-day high (chandelier stop); raise it as new highs print." },
        { action: "Exit trigger", level: "Close < $57.7", why: "A break of the 20-day average would end the short-term uptrend." },
      ],
      notes: [
        "Overbought: RSI ~74 and the price is ~33% above its 50-day average. Pullbacks of 10–15% are common after runs like this.",
        "Event risk: Q4 results (around Feb 2027) are the next big move; options usually price a large one-day swing.",
        "Position sizing: at ~$7 risk per share to the stop, cap the position so a stop-out costs no more than 1–2% of your portfolio.",
      ],
    },
  },

  PATH: {
    conviction: "Low",
    headline: "Stuck at its 52-week low after the guidance cut; oversold but no catalyst yet",
    news: [
      { date: "4 Dec", text: "Fell about 8.5% after Q4 revenue guidance ($502–507M) missed the ~$521M consensus; Q4 ARR growth guided to ~10.5%." },
      { date: "4–9 Dec", text: "DA Davidson downgraded to Underperform ($10); UBS, Wells Fargo, Truist and others cut their targets. Eight cut on 9 Dec alone." },
      { date: "11–14 Dec", text: "Basing near the low: closed $9.10 on 11 Dec and $9.20 on 14 Dec, versus the $9.03 52-week low." },
    ],
    keyPoints: [
      "Down ~30% in a month; RSI ~26 (oversold)",
      "Consensus target ~$14.28 (Benzinga) vs a $9.20 price",
      "Ratings: 4 Buy, 15 Hold, 2 Sell",
      "Watch $9.03: a close below would mean a new low",
    ],
    extraWhy: "Update, 15 Dec: the selling has paused right on the 52-week low. On the latest figures, UiPath trades at roughly 3× sales and about 13× forward earnings (Kalshi data). That's cheap for a profitable software company growing ARR around 11%, which is why some retail buyers stepped in. But estimates are still being cut and nothing is due until the March results. HOLD with low conviction. A base forming above $9 would be the first sign of a bottom.",
    analystView: "MarketBeat: 4 Buy, 15 Hold, 2 Sell. Consensus target about $14.28 (Benzinga). DA Davidson Underperform $10.",
    extraSources: [
      { title: "24/7 Wall St – UiPath crashes 12% despite beat", url: "https://www.webull.com/news/16036251651154945" },
      { title: "Kalshi – PATH key statistics", url: "https://kalshi.com/stocks/path" },
      { title: "Benzinga – PATH quote & consensus", url: "https://www.benzinga.com/quote/PATH" },
    ],
  },

  SE: {
    headline: "Holding its rebound at ~$73 with a $1B buyback; still in a longer downtrend",
    news: [
      { date: "30 Nov", text: "Goldman Sachs resumed coverage at Buy with a $99 target." },
      { date: "10 Dec", text: "Sea announced plans to launch a Singapore AI data centre in 2029." },
      { date: "11 Dec", text: "Jumped about 5.5% to $73.30 (intraday range $68.00–75.04)." },
      { date: "14 Dec", text: "Flat at $73.34; no new company news. It's down about 42% year to date." },
    ],
    keyPoints: [
      "$1B open-ended buyback authorised",
      "Holding above the 20-day average (~$69.4)",
      "Still below the 50-day (~$77.5) and 200-day (~$92.1) averages",
      "Google Finance: 10 Buy, 1 Hold",
    ],
    extraWhy: "Update, 15 Dec: a quiet few days after the 11 Dec bounce. The stock is holding above its 20-day average, but it needs to clear the 50-day average near $77.5 to break the downtrend. Nothing has changed in the business case: revenue grew 43% in Q3 while the shares fell about 42% this year. We keep BUY with medium conviction and suggest averaging in.",
    analystView: "Goldman Sachs Buy $99 (30 Nov). Google Finance: 10 of 11 analysts rate it Buy. Zacks Rank: Strong Sell on estimate cuts.",
    extraSources: [
      { title: "Kalshi – SE price history", url: "https://kalshi.com/stocks/se" },
      { title: "Macroaxis – SE quote, 11 Dec", url: "https://www.macroaxis.com/stock/SE/Sea" },
      { title: "Google Finance – SE analyst ratings", url: "https://www.google.com/finance/beta/quote/SE:NYSE" },
    ],
  },

  QBTS: {
    news: [
      { date: "3 Dec", text: "Rose 13.4% to $10.64 on nearly 57M shares as quantum stocks rallied on an NSA post-quantum encryption warning." },
      { date: "3 Dec", text: "VP Sophie Ames sold 17,275 shares at about $10.18." },
      { date: "11 Dec", text: "Zacks: shares up 13.8% so far in December; flags the CHIPS Act funding and the Davidson deal as 2027 drivers." },
      { date: "14–15 Dec", text: "Closed at $8.62 (−12.6% on the week). The lead-plaintiff deadline in the class action is 15 Dec." },
    ],
    keyPoints: [
      "Q3 revenue $4.5M (+21%); 9-month bookings $37.4M (+611%)",
      "$503M cash and investments",
      "Class action for Feb–Aug 2026 buyers; lead-plaintiff deadline 15 Dec",
      "60-day historical vol ~99%; beta ~3.8",
    ],
    extraSources: [
      { title: "Zacks – QBTS rallies in December (11 Dec)", url: "https://www.zacks.com/stock/news/3044927/qbts-rallies-in-december-3-reasons-to-buy-d-wave-stock-for-2027" },
      { title: "Tickeron – QBTS: a 46% rebound and the backlog", url: "https://tickeron.com/blogs/d-wave-quantum-qbts-a-8-4-month-a-46-rebound-and-what-the-backlog-really-says-55993/" },
      { title: "GlobeNewswire – QBTS class action notice", url: "https://www.globenewswire.com/news-release/2026/12/15/3421617/0/en/d-wave-quantum-inc-nasdaq-qbts-shareholder-alert-investors-with-losses-may-seek-to-lead-the-class-action-in-d-wave-quantum-inc-securities-lawsuit-contact-portnoy-law-firm.html" },
      { title: "MarketBeat – D-Wave insider sale & targets", url: "https://www.marketbeat.com/instant-alerts/price-d-wave-quantum-nasdaq-qbts-shares-up-37-still-a-buy-2026-12-07/" },
    ],
  },

  HQ: {
    headline: "Whipsawing 10–20% a day with the quantum group; thinly traded and pre-revenue",
    news: [
      { date: "3 Dec", text: "Up about 19% intraday as quantum stocks rallied on the post-quantum encryption warning; no company news." },
      { date: "4 Dec", text: "Fell 13.7% to $10.32 as speculative tech sold off on AI-spending worries." },
      { date: "9 Dec", text: "Previewed 'Carbon', its quantum algorithm synthesis technology, and showcased progress across its software stack." },
      { date: "11–14 Dec", text: "Rose 10.3% on 11 Dec on very low volume, then slipped to $8.97 on 14 Dec." },
    ],
    keyPoints: [
      "Q3: zero revenue, operating loss ~$10.5M, cash ~$102.8M",
      "Letter of intent to buy Entropica Labs for ~$27M in shares",
      "Average volume only ~200k shares a day, so liquidity is thin",
      "Buy-rated by Needham ($19) and Craig-Hallum ($21)",
    ],
    extraWhy: "Update, 15 Dec: Horizon's moves are driven almost entirely by quantum-sector sentiment. It has no revenue yet, and with only ~200k shares trading on a typical day, prices can jump or drop sharply on small orders. Q3 net income of $33.4M came only from a $43.1M non-cash warrant gain; the operating loss was about $10.5M. The Carbon preview and the planned Entropica deal build out the software stack. HOLD with low conviction: speculative, and only in small size with limit orders.",
    extraRisks: [
      { risk: "Liquidity", scenario: "Thin trading means wide bid-ask spreads and big gaps on small orders.", warningSign: "Daily volume below 100k shares.", severity: "High" },
    ],
    analystView: "MarketBeat: consensus Buy, average target about $20 (Needham $19, Craig-Hallum $21). Weiss Ratings: Sell.",
    extraSources: [
      { title: "Kalkine – HQ retreats with speculative tech (7 Dec)", url: "https://kalkine.com/news/technology/horizon-quantum-nasdaqhq-retreats-as-an-ai-driven-nasdaq-slide-hits-speculative-tech" },
      { title: "Kalkine – HQ Q3 results & Entropica LOI", url: "https://kalkine.com/news/technology/inside-the-third-quarter-results-entropica-letter-of-intent-and-hardware-tests-horizon-quantum-nasdaqhq-stock-in-play-today" },
      { title: "Morningstar – HQ quote & Carbon news", url: "https://www.morningstar.com/stocks/xnas/hq/quote" },
      { title: "MarketBeat – HQ jumps 10.3% (11 Dec)", url: "https://www.marketbeat.com/instant-alerts/price-horizon-quantum-computing-pte-nasdaq-hq-stock-jumps-103-whats-next-2026-12-11/" },
    ],
  },

  UBER: {
    conviction: "Low",
    headline: "Three downgrades in a week on robotaxi fears push Uber to a 52-week low",
    news: [
      { date: "8 Dec", text: "MoffettNathanson downgraded to Neutral and cut its target to $82 from $97." },
      { date: "9–10 Dec", text: "Hit a 52-week low near $61. Arete Research downgraded both Uber and Lyft to Sell." },
      { date: "11 Dec", text: "Wells Fargo cut to Equal Weight with a $64 target (from $87), citing Tesla and Waymo robotaxis. It was the stock's 7th straight daily loss." },
      { date: "14 Dec", text: "Closed at $60.23; RSI ~28 (oversold). Motional launched driverless rides on Uber in Las Vegas on 2 Dec." },
    ],
    keyPoints: [
      "Down ~26% this year and ~13% in a month",
      "Mobility operating income $2.36B in Q3 (+27%)",
      "Free-cash-flow multiple near a record low (~12×)",
      "Average analyst target still ~$94 (GuruFocus)",
    ],
    extraWhy: "Update, 15 Dec: the debate has shifted from 'how fast can Uber grow' to 'will robotaxis cut Uber out'. Three firms downgraded it in a week, and the shares are at a 52-week low despite strong results: Q3 gross bookings rose 20% and Mobility profit rose 27%. Uber is partnering rather than fighting (Motional in Las Vegas, the Rivian D2 and others), and the stock now trades at roughly 12× free cash flow. We keep BUY but cut conviction to Low. The trend is clearly down, so buy only in small tranches and reassess if Tesla or Waymo win major cities without Uber.",
    extraRisks: [
      { risk: "Disintermediation", scenario: "Waymo, Tesla and Zoox scale their own consumer apps and take high-value urban rides.", warningSign: "A major robotaxi operator ends or declines an Uber partnership.", severity: "High" },
    ],
    analystView: "December moves: MoffettNathanson Neutral $82, Arete Sell, Wells Fargo Equal Weight $64, Stifel Hold $70 (initiated), Guggenheim Buy $110 (cut from $125). Average target about $94 (GuruFocus).",
    extraSources: [
      { title: "Bloomberg – Uber 'uninvestable', Lyft 'a short' (11 Dec)", url: "https://www.bloomberg.com/news/articles/2026-12-11/uber-uninvestable-lyft-a-short-analysts-warn-on-rideshares" },
      { title: "GuruFocus – Wells Fargo downgrade", url: "https://www.gurufocus.com/news/9252430/uber-faces-downgrade-as-robotaxi-competition-grows" },
      { title: "EBC – Uber hits 52-week low", url: "https://www.ebc.com/forex/uber-stock-52-week-low-robotaxis" },
      { title: "PrimeXBT – Uber analyst actions table", url: "https://primexbt.com/market-research/uber-stock-forecast/" },
    ],
  },

  PSQL: {
    headline: "Biggest one-day jump since listing (+30%) with no company news; treat it as a spike",
    news: [
      { date: "3 Dec", text: "Jumped about 20% intraday as quantum stocks rallied after a post-quantum encryption warning." },
      { date: "7 Dec", text: "Pasqal's neutral-atom computers became available through qBraid's cloud platform." },
      { date: "14 Dec", text: "Rose about 30% to $6.24, its largest one-day gain since listing, on roughly 8× normal volume. No company news; it was on Israel's 12-company shortlist for its Project Nexus quantum tender." },
    ],
    keyPoints: [
      "Up ~54% in a month and ~110% off the $2.97 low",
      "Market value ~$1.3B on ~212M shares",
      "Analysts: consensus Buy, targets $12–20",
      "60-day historical vol ~121%: big daily swings are normal",
    ],
    extraWhy: "Update, 15 Dec: Monday's 30% jump came without company news, in a strong day for tech and quantum stocks. Tickeron notes the stock averages daily swings of more than 5%. The fundamentals haven't changed: €313M of cash against tiny, falling revenue. After a move like this, a sharp pullback is common. HOLD with low conviction: if you own it, consider taking some profit into spikes. If you don't, avoid chasing.",
    extraRisks: [
      { risk: "Spike reversal", scenario: "A news-less 30% jump on 8× volume fades as quickly as it came.", warningSign: "A close back below $5 (the 14 Dec opening gap).", severity: "High" },
    ],
    analystView: "Consensus Buy with targets of $12–20 (Perplexity Finance summary); FactSet average about $12.37 across 5 ratings (Fox Business).",
    extraSources: [
      { title: "Kalkine – Pasqal leaps 29% (14 Dec)", url: "https://kalkine.com/news/technology/why-did-pasqal-leap-29-to-about-usd-620-as-quantum-stocks-led-mondays-market-movers-and-what-does-it-mean-for-pasqal-holding-nasdaqpsql" },
      { title: "GuruFocus – PSQL soars 21.5% amid tech rally", url: "https://www.gurufocus.com/news/9254967/pasqal-psql-stock-soars-215-today-amid-broad-tech-rally" },
      { title: "Tickeron – Why PSQL is up 22% (Project Nexus)", url: "https://tickeron.com/blogs/why-is-pasqal-holding-sa-psql-stock-up-22-45-today-63521/" },
      { title: "Fox Business – PSQL quote & consensus", url: "https://www.foxbusiness.com/quote?stockTicker=PSQL" },
    ],
  },
};

export function applyUpdate(base, symbol) {
  const u = UPDATES[symbol];
  if (!u || !base) return base;
  const { extraWhy, extraCatalysts, extraRisks, extraSources, ...over } = u;
  return {
    ...base,
    ...over,
    whyThisCall: extraWhy ? [extraWhy, ...(base.whyThisCall || [])] : base.whyThisCall,
    catalysts: [...(extraCatalysts || []), ...(base.catalysts || [])],
    risks: [...(extraRisks || []), ...(base.risks || [])],
    sources: [...(extraSources || []), ...(base.sources || [])],
    updatedAt: UPDATE_DATE,
  };
}
