// Bagz v2.2.0 – research updates layered on top of the base analyses in seed.js.
// Researched 14 Dec 2026 (news up to the 11 Dec close and 14 Dec pre-market).
// Fields here override the base entry; extraWhy / extraCatalysts / extraRisks / extraSources are added to it.

export const UPDATE_DATE = "2026-12-14T14:30:00.000Z"; // 14 Dec 2026, 10:30 PM SGT

export const UPDATES = {
  VKTX: {
    headline: "Takeover chatter pushed it up ~30% in two days, but nothing is confirmed",
    news: [
      { date: "9 Dec", text: "Shares jumped about 13% on unconfirmed social-media reports that AbbVie's corporate jet had visited San Diego, where Viking is based. Neither company has commented." },
      { date: "10 Dec", text: "Another gain of nearly 16% on a day the S&P 500 fell almost 3%, with no company news. Short interest near 20% of the float added fuel through short covering." },
      { date: "10 Dec", text: "Director Charles Rowland Jr. sold 32,000 shares at about $40.29 (~$1.29M), cutting his direct holding by 58%." },
      { date: "11 Dec", text: "Gave back about 5.6% to close at $38.15, still around 34% higher than a month ago." },
    ],
    keyPoints: [
      "Up ~34% in a month on AbbVie takeover speculation (unconfirmed)",
      "Director sold $1.29M of stock into the spike on 10 Dec",
      "Analysts: 1 Strong Buy, 9 Buy, 2 Hold; average target ~$93",
      "Fundamentals unchanged: $960M cash, Phase 3 results in 2027",
    ],
    extraWhy: "Update, 14 Dec: the stock's sharp rise this month is driven by takeover rumours, not by new data. Unconfirmed reports linked AbbVie to Viking, and the shares rose roughly 30% over 9–10 December before easing on 11 December. A deal would validate the obesity asset, but buying on a rumour is risky: if no bid appears, the move can unwind quickly, and a director sold into the spike. We keep the BUY with low conviction on the fundamentals, but prefer buying on pullbacks rather than chasing the rumour.",
    extraCatalysts: [
      { event: "Any AbbVie (or other) bid confirmation", timing: "Unknown", impact: "Positive", detail: "Only rumours so far. Neither company has commented." },
    ],
    extraRisks: [
      { risk: "Rumour unwind", scenario: "No bid materialises and the takeover premium fades, taking the stock back toward pre-rumour levels around $30.", warningSign: "Volume fades and shares slip back below the 20-day average.", severity: "High" },
    ],
    analystView: "MarketBeat (14 Dec): 1 Strong Buy, 9 Buy and 2 Hold ratings, with an average 12-month target of about $93. Canaccord raised its target to $118 in October.",
    extraSources: [
      { title: "Yahoo Finance – VKTX jumps 13% on AbbVie buyout rumours", url: "https://finance.yahoo.com/healthcare/articles/vktx-stock-jumps-13-rumors-124100396.html" },
      { title: "Trefis – Viking rose 16% as biotech fell (11 Dec)", url: "https://www.trefis.com/stock/vktx/articles/634191/why-is-viking-therapeutics-stock-going-up/2026-12-11" },
      { title: "Investing.com – Viking director sells $1.29M", url: "https://www.investing.com/news/insider-trading-news/viking-therapeutics-director-sells-129m-in-common-stock-93CH-5083022" },
      { title: "Daily Political – VKTX analyst ratings summary", url: "https://www.dailypolitical.com/2026/12/14/viking-therapeutics-inc-vktx-what-are-brokerages-saying-about-this-stock.html" },
    ],
  },

  RBLX: {
    headline: "Wall Street flips bullish on AI game-building, but the stock is now overbought",
    news: [
      { date: "7 Dec", text: "Bank of America upgraded to Buy and raised its target from $48 to $80, citing AI tools that cut game-development cost and time, and a smaller-than-feared GTA VI impact. Morgan Stanley raised its target to $68." },
      { date: "8–11 Dec", text: "CEO David Baszucki sold about $40M of stock over two days under a trading plan set months earlier." },
      { date: "11 Dec", text: "JPMorgan and Piper Sandler upgraded to Overweight with targets of $80 and $86. Shares closed at $71.58, up ~20% on the week." },
      { date: "14 Dec", text: "Traded near $75.50 pre-market after the upgrades. Roblox Build, its AI creation tool, has helped publish over 300,000 games." },
    ],
    keyPoints: [
      "Three upgrades in a week (BofA, JPMorgan, Piper Sandler)",
      "Up ~36% in a month; RSI near 78, which is overbought",
      "CEO sold ~$40M under a pre-set plan",
      "Bookings still fell 12% YoY in Q3; Q4 guide −10% to −15%",
    ],
    extraWhy: "Update, 14 Dec: sentiment has turned sharply. Three brokers upgraded the stock in a week on the view that AI game-creation tools (300,000+ games built with Roblox Build) will refill the content pipeline, and the shares rallied about 36% in a month. But the fundamentals haven't changed since Q3: bookings and users are still falling year on year, and the Q4 guide is soft. With RSI near 78 and the price far above its moving averages, we keep HOLD. The thesis is improving, but the entry is stretched. The February Q4 report is the real test.",
    extraCatalysts: [
      { event: "Q4 2026 results", timing: "Feb 2027", impact: "Mixed", detail: "Must show bookings stabilising to justify the re-rating." },
    ],
    extraRisks: [
      { risk: "Momentum reversal", scenario: "After a 36% one-month rally on analyst upgrades, any soft holiday data triggers a sharp pullback.", warningSign: "Close back below the 20-day average (~$57).", severity: "Medium" },
    ],
    analystView: "Upgrades in December: BofA Buy ($80), JPMorgan Overweight ($80), Piper Sandler Overweight ($86), Morgan Stanley target $68. The Street average target (~$54 per Blockonomi) still lags the price.",
    extraSources: [
      { title: "Yahoo Finance – BofA sees 'TikTok moment' for Roblox", url: "https://finance.yahoo.com/markets/stocks/article/roblox-stock-gains-as-bofa-sees-tiktok-moment-coming-with-ai-speeding-up-game-development-194829094.html" },
      { title: "Benzinga – JPMorgan & Piper upgrade Roblox (14 Dec)", url: "https://www.benzinga.com/analyst-stock-ratings/upgrades/26/12/64109878/why-is-roblox-stock-surging-monday" },
      { title: "24/7 Wall St – CEO sold $40M in 2 days", url: "https://247wallst.com/investing/2026/12/11/roblox-ceo-david-baszucki-just-sold-40-million-of-rblx-stock-in-2-days/" },
      { title: "Blockonomi – RBLX rallies 20% in a week", url: "https://blockonomi.com/roblox-rblx-stock-rallies-20-in-a-week-as-jpmorgan-turns-bullish/" },
    ],
  },

  PATH: {
    conviction: "Low",
    headline: "Sold off ~30% in a month after a weak outlook, now deeply oversold near its 52-week low",
    news: [
      { date: "4 Dec", text: "Fell 8.5% to $10.44 after Q4 revenue guidance of $502–507M missed the ~$521M consensus. Q4 ARR growth was guided to about 10.5%, below the 12% expected." },
      { date: "4–5 Dec", text: "DA Davidson downgraded to Underperform ($10 target). UBS, Wells Fargo and Truist cut their targets." },
      { date: "9 Dec", text: "Dropped another 5.6% to $9.78 as eight brokers cut targets in one session. The average new target was about $12." },
      { date: "11 Dec", text: "Closed at $9.10, just above the $9.03 52-week low, with RSI around 24 (oversold)." },
    ],
    keyPoints: [
      "Down ~31% in a month on a weak Q4 guide",
      "Q4 ARR growth guided ~10.5% vs 12% expected",
      "Ratings: 4 Buy, 15 Hold, 2 Sell; wave of target cuts",
      "RSI ~24 (oversold), right at the 52-week low",
    ],
    extraWhy: "Update, 14 Dec: the market punished the slowdown hard. After the 3 Dec results the stock fell from about $11.40 to $9.10, a new 52-week low, as Q4 revenue and ARR guidance came in below expectations and brokers cut targets. UiPath is still GAAP-profitable and growing ARR double digits, so the valuation now looks undemanding, and the stock is technically oversold. But there is no catalyst until the March results, and estimates are still falling. We keep HOLD, with low conviction, until the selling stabilises.",
    extraRisks: [
      { risk: "Estimate cuts continue", scenario: "More downgrades and a weak FY28 outlook in March push the shares below the 52-week low.", warningSign: "A daily close below $9.03 on high volume.", severity: "High" },
    ],
    analystView: "MarketBeat: 4 Buy, 15 Hold and 2 Sell ratings. DA Davidson moved to Underperform ($10). Eight brokers cut targets on 9 Dec, to an average of about $12 (Alphastreet).",
    extraSources: [
      { title: "Motley Fool – UiPath falls after Q4 guide misses", url: "https://www.fool.com/coverage/stock-market-today/2026/12/04/stock-market-today-dec-4-uipath-falls-after-fourth-quarter-revenue-guidance-misses-expectations/" },
      { title: "GuruFocus – softer ARR guidance; Truist cuts target", url: "https://www.gurufocus.com/news/9240469/uipath-path-shares-slide-6-on-softer-arr-guidance-truist-cuts-target-to-10" },
      { title: "Alphastreet – eight analysts cut targets (9 Dec)", url: "https://news.alphastreet.com/why-uipath-is-dropping-5-6-barclays-maintains-equal-weight/" },
      { title: "Defense World – DA Davidson downgrade, ratings mix", url: "https://www.defenseworld.net/2026/12/05/uipath-nysepath-shares-gap-down-after-analyst-downgrade.html" },
    ],
  },

  SE: {
    headline: "Bouncing off its lows with a $1B buyback, but still ~50% below its peak",
    news: [
      { date: "Nov", text: "Management kept its 2026 targets and authorised a $1B open-ended share buyback." },
      { date: "30 Nov", text: "Goldman Sachs resumed coverage at Buy with a $99 target, citing growth across Shopee, Monee and Garena." },
      { date: "10 Dec", text: "Sea announced plans to launch a Singapore AI data centre in 2029." },
      { date: "11 Dec", text: "Rose about 5.5% to close at $73.30 after an intraday jump of up to 8%. It remains about 50% below its $148 52-week high." },
    ],
    keyPoints: [
      "$1B open-ended buyback authorised",
      "Goldman resumes at Buy ($99 target)",
      "Trailing P/E ~27x vs a 5-year median of ~85x (GuruFocus)",
      "Still in a downtrend: below its 50- and 200-day averages",
    ],
    extraWhy: "Update, 14 Dec: the share price has de-rated far more than the business. The stock is down about 40% this year while revenue grew 43% in Q3. A $1B buyback and Goldman's Buy initiation give some support, and the 11 Dec bounce shows buyers stepping in near the $62–70 zone. Capex is rising for logistics and AI servers, with a Singapore AI data centre planned for 2029, and that is weighing on near-term margins and estimates. We keep BUY with medium conviction, but the chart is still in a downtrend, so averaging in makes more sense than buying all at once.",
    extraCatalysts: [
      { event: "Buyback execution", timing: "Ongoing", impact: "Positive", detail: "$1B open-ended authorisation." },
      { event: "Singapore AI data centre", timing: "2029", impact: "Mixed", detail: "Long-term capability, but adds to capex now." },
    ],
    extraRisks: [
      { risk: "Rising capex", scenario: "Logistics and AI spending keeps squeezing margins, and estimates keep falling.", warningSign: "Further broker estimate cuts or a lower Shopee EBITDA target.", severity: "Medium" },
    ],
    analystView: "Goldman Sachs: Buy, $99 (30 Nov). Barclays: Overweight, target lowered (11 Dec). Zacks rates it Sell on estimate revisions. The consensus remains Buy.",
    extraSources: [
      { title: "GuruFocus – SE rebounds 8% on Friday", url: "https://www.gurufocus.com/news/9252898/sea-limited-se-stock-rebounds-8-on-friday-still-far-below-52week-high" },
      { title: "Yahoo Finance – Sea quote & $1B buyback", url: "https://finance.yahoo.com/quote/SE/" },
      { title: "AD HOC NEWS – Goldman resumes at Buy", url: "https://www.ad-hoc-news.de/boerse/news/corporate-news/sea-limited-stock-goldman-sachs-resumes-coverage-with-buy-rating/70569312" },
      { title: "Morningstar – Sea quote & AI data centre news", url: "https://www.morningstar.com/stocks/xnys/se/quote" },
    ],
  },

  PSQL: {
    headline: "Quantum stocks rallied on a post-quantum security warning; Pasqal bounced ~60% off its low",
    news: [
      { date: "3 Dec", text: "Jumped about 20% intraday as quantum stocks rallied after tech giants and the US government called for an encryption overhaul. There was no Pasqal-specific news." },
      { date: "7 Dec", text: "Pasqal made its neutral-atom quantum computers available through qBraid's cloud platform." },
      { date: "9 Dec", text: "Rose 12% to $4.80, up about 17% on the week." },
      { date: "11 Dec", text: "Closed at $4.81, up from a $2.97 low but still about 80% below its $24.69 high." },
    ],
    keyPoints: [
      "Bounced ~60% from its $2.97 low with the quantum sector",
      "New cloud access via qBraid (7 Dec)",
      "Market cap ~$0.9–1.0B at ~212M shares",
      "Very volatile: 35 daily moves over 5% since the August listing",
    ],
    extraWhy: "Update, 14 Dec: the recent rally is sector-driven, a sentiment wave after a post-quantum encryption warning lifted all quantum names, rather than company news. Pasqal's own update was wider cloud access through qBraid. Analysts who cover it are bullish (MarketBeat counts 1 Strong Buy, 4 Buy and 1 Hold, with targets from Needham at $16 and UBS at $16), but revenue is tiny and still falling. The stock moved more than 5% on 35 of its first ~74 trading days. HOLD with low conviction: treat it as a small speculative position and expect big swings both ways.",
    extraCatalysts: [
      { event: "Quantum sector sentiment", timing: "Ongoing", impact: "Mixed", detail: "The shares trade with peers like IonQ and Rigetti on sector headlines." },
    ],
    extraRisks: [
      { risk: "Warrant supply", scenario: "Exercise of warrants (a 13G filing covers 16.3M shares, subject to a cap) adds selling pressure.", warningSign: "New 13G/13D filings or a rising share count.", severity: "Medium" },
    ],
    analystView: "MarketBeat: 1 Strong Buy, 4 Buy and 1 Hold. Targets include Needham $16 (Buy) and UBS $16. Cantor Fitzgerald initiated coverage in October with a positive rating.",
    extraSources: [
      { title: "GuruFocus – Pasqal soars on post-quantum warning", url: "https://www.gurufocus.com/news/9237950/why-pasqal-psql-stock-is-soaring-today-postquantum-encryption-warning" },
      { title: "Kalkine – Pasqal 17% weekly gain", url: "https://kalkine.com/news/technology/can-pasqal-nasdaqpsql-hold-a-17-weekly-gain-after-the-nsa-post-quantum-warning" },
      { title: "Stock Titan – PSQL news & filings", url: "https://www.stocktitan.net/overview/PSQL/" },
      { title: "MarketBeat – Pasqal shares gap up", url: "https://www.marketbeat.com/instant-alerts/price-pasqal-nasdaq-psql-shares-gap-up-still-a-buy-2026-12-03/" },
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
