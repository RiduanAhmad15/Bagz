// Bagz v2.4.1 – 17 Dec 2026 research pass for all 24 stocks (prices: close of Wed 16 Dec 2026).
// Layered on top of seed.js + updates.js by applyUpdate(): addNews is put in front of the existing "What's new"
// items, headline/keyPoints/exitPlan/conviction replace the earlier ones, extraWhy/extraSources are added to the top.

export const LATEST_DATE = "2026-12-17T18:00:00.000Z"; // 17 Dec 2026, 7 PM CET

export const LATEST = {
  RBLX: {
    headline: "Pulling back from $74 resistance as the ad rollout begins; exit plan still applies",
    addNews: [
      { date: "16 Dec", text: "Fell 3.1% to $69.46 after failing again near the $72–74 zone. It's still up ~50% in a month." },
    ],
    keyPoints: [
      "Closed at $69.46 on 16 Dec; the 20-day high of $74.37 is still the ceiling",
      "Pre-roll ads are live for a small group of mobile players; creators get 70% of ad revenue",
      "Support at ~$66, then the 20-day average (~$60)",
      "Exit plan: trim at $74–75 and $80–86, trailing stop near $63, exit on a close below ~$60",
    ],
    exitPlan: {
      asOf: "Close 16 Dec 2026 ($69.46)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "57% / 75%", note: "Annualised. Calmer than its 1-year average of ~76%" },
        { label: "ATR (14-day)", value: "$3.71 (5.3%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.50", note: "Tends to move ~1.5× the market" },
        { label: "Implied vol", value: "~69%", note: "Last reading 69.2% (18 Dec options, Unusual Whales); IV rank 34" },
        { label: "Expected 1-month move", value: "±$14 (±20%)", note: "From implied vol: price × IV × √(21/252)" },
        { label: "Max drawdown (1y)", value: "−59.3%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$74–75", why: "The 20-day high of $74.37, where the rally has stalled twice." },
        { action: "Trim 1/3", level: "$80–86", why: "The cluster of analyst targets (BofA/JPM $80, Roth $85, Piper $86)." },
        { action: "Trailing stop on the rest", level: "~$63", why: "3× ATR below the 20-day high (chandelier stop); raise it as new highs print." },
        { action: "Exit trigger", level: "Close < ~$60", why: "A close below the 20-day average would end the short-term uptrend." },
      ],
      notes: [
        "RSI is still near 70 after a ~50% month: pullbacks of 10–15% are normal after runs like this.",
        "Event risk: Q4 results (around Feb 2027) are the next big move; options usually price a large one-day swing.",
        "Position sizing: at ~$6.5 risk per share to the stop, cap the position so a stop-out costs no more than 1–2% of your portfolio.",
      ],
    },
  },
  VKTX: {
    headline: "Drifting just below $40 as the AbbVie talk ages; still no bid",
    addNews: [
      { date: "16 Dec", text: "Slipped 2.4% to $39.15. Neither company has confirmed any talks, and AbbVie has a San Diego R&D site and a Halozyme deal there that could explain the jet visits." },
    ],
    keyPoints: [
      "Closed at $39.15 on 16 Dec, about 64% above the October low",
      "No confirmed bid; earlier Pfizer takeover rumours came to nothing",
      "60-day volatility has eased to ~85% (20-day ~95%)",
      "Exit plan: trim at $41.7–43.1, trailing stop near $34, exit on a close below ~$33",
    ],
    exitPlan: {
      asOf: "Close 16 Dec 2026 ($39.15)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "95% / 85%", note: "Annualised. Above its 1-year average of ~71%" },
        { label: "ATR (14-day)", value: "$2.49 (6.4%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.05", note: "Most of its moves are company-specific, not market-driven" },
        { label: "Implied vol", value: "n/a", note: "No current reading found; last seen 56.8% (4 Nov, before the rally)" },
        { label: "Expected 1-month move", value: "±$10 (±25%)", note: "Estimated from 60-day HV, since IV is unavailable" },
        { label: "Max drawdown (1y)", value: "−42.5%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$41.7–43.1", why: "The 20-day high and the 52-week high, where sellers stepped in before." },
        { action: "Hold 1/3 for the event", level: "—", why: "Keep exposure in case a bid is confirmed; a deal would set a new price." },
        { action: "Trailing stop on the rest", level: "~$34", why: "3× ATR below the 20-day high (chandelier stop), near the $35 offering price." },
        { action: "Exit trigger", level: "Close < ~$33", why: "A close below the 20-day average would signal the takeover premium is fading." },
      ],
      notes: [
        "Gap risk: a stop order will NOT protect you from an overnight gap. If the rumour is denied, the shares could open well below the stop.",
        "If a deal is announced at a fixed cash price, the shares usually trade just under the offer. Selling then avoids deal-break risk.",
        "Position sizing: at ~$5 risk per share to the stop, cap the position so a stop-out costs no more than 1–2% of your portfolio.",
      ],
    },
  },
  PSQL: {
    headline: "Still climbing (+3.8% to $6.77) after a 41% week; it's a momentum spike, not news",
    addNews: [
      { date: "16 Dec", text: "Rose another 3.8% to $6.77, up 41% in a week and more than double its October low. There's still no company announcement behind the move." },
    ],
  },
  PATH: {
    headline: "New 52-week low at $8.97; oversold, but estimates are still falling",
    addNews: [
      { date: "16 Dec", text: "Closed at $8.97, just under the old $9.03 low. It's down ~32% in a month and RSI is ~24 (deeply oversold)." },
      { date: "12 Dec", text: "Motley Fool: the stock looks cheap, but growth has slowed to ~12%, so it could be a value trap." },
    ],
    extraSources: [{ title: "Motley Fool – Is UiPath a buy for 2027? (12 Dec)", url: "https://fool.com/investing/2026/12/12/is-uipath-stock-a-buy-for-2027" }],
  },
  SE: {
    addNews: [{ date: "16 Dec", text: "Slipped 2.8% to $71.19, giving back part of the 11 Dec bounce. It's down ~42% this year with no new company news." }],
  },
  UBER: {
    addNews: [
      { date: "16 Dec", text: "Up 1.2% to $58.30, just above the 52-week low. RSI ~27 (oversold) after four downgrades in four days earlier in December." },
      { date: "9 Dec", text: "Rivian and Uber unveiled the D2 driverless rideshare vehicle." },
    ],
    extraSources: [{ title: "PrimeXBT – Uber four downgrades in four days", url: "https://primexbt.com/market-research/uber-stock-forecast/" }],
  },
  QBTS: {
    addNews: [
      { date: "16 Dec", text: "Closed at $8.69 (−12.8% on the week). Quantum stocks have handed back much of the early-December rally." },
      { date: "Dec", text: "Zacks picked D-Wave as one of two quantum stocks to consider for 2027, citing government demand and real customer use cases." },
    ],
    extraSources: [{ title: "Zacks – Quantum stocks face a 2026 reset", url: "https://www.zacks.com/stock/news/3034111/quantum-stocks-face-a-2026-reset-2-picks-to-consider-for-2027" }],
  },
  HQ: {
    addNews: [{ date: "16 Dec", text: "Fell 3.2% to $9.10, down ~17% in a month. Trading stays thin, so moves are exaggerated." }],
  },
  KOPN: {
    headline: "Down 22% in a week to $2.21 with no new company news",
    addNews: [
      { date: "16 Dec", text: "Fell 7.9% to $2.21, down ~22% in a week and ~28% in a month, near the lower end of its 52-week range ($1.81–$6.61)." },
      { date: "Early Dec", text: "Traded around $3.00–3.30 before the slide. No company announcement explains the drop." },
    ],
    keyPoints: [
      "Down ~67% from its 52-week high; RSI ~32",
      "Business is still mostly defense microdisplays and funded R&D",
      "Retail-heavy, small-cap stock: big daily swings (60-day volatility ~100%)",
    ],
    extraSources: [{ title: "AAII – Why Kopin stock is down (Dec 2026)", url: "https://www.aaii.com/investingideas/article/574129-why-kopin-corporation8217s-kopn-stock-is-down-1047" }],
  },
  NKE: {
    headline: "Reports fiscal Q2 tonight (17 Dec, after the close); the stock sits near its lows",
    addNews: [
      { date: "17 Dec", text: "Fiscal Q2 2027 results come after the close, with the call at 2 pm PT. Analysts expect about $0.38 a share on about $11.1B revenue (Benzinga Pro), versus $0.53 a year ago." },
      { date: "Oct", text: "Nike guided fiscal 2027 revenue down by a high-single-digit percentage and adjusted EPS of $1.15–1.35." },
    ],
    keyPoints: [
      "Closed at $33.59 on 16 Dec, down ~12% in a month",
      "First report since November's investor day: watch Greater China, sportswear and Jordan",
      "Expect a big move either way after the results",
    ],
    extraSources: [
      { title: "Benzinga – Nike Q2 earnings preview", url: "https://www.benzinga.com/node/63956189" },
      { title: "Nike – Q2 FY27 earnings date announcement", url: "https://finviz.com/news/425890/nike-inc-announces-second-quarter-fiscal-2027-earnings-and-conference-call" },
    ],
  },
  CAT: {
    headline: "Bounced 3.1% to $544.63 after a CPI-driven sell-off; still ~50% below its June peak",
    addNews: [
      { date: "10 Dec", text: "Fell about 6–8% after hotter-than-expected inflation data hit the Dow; the shares are more than 50% below their June peak." },
      { date: "15 Dec", text: "Caterpillar kept its quarterly dividend unchanged." },
      { date: "16 Dec", text: "Rebounded 3.1% to $544.63." },
    ],
    keyPoints: [
      "Down ~49% from the $1,073 June high; 52-week low $508.11 (20 Nov)",
      "Data-centre power demand and record backlog still support the BUY case",
      "Very sensitive to rates and inflation data: beta ~1.8",
    ],
    extraSources: [
      { title: "Journal Arta – CAT falls after CPI (10 Dec)", url: "https://journalarta.com/en/2026/12/10/cat-stock-caterpillar-crashes-cpi-541-down-50-percent-peak/" },
      { title: "Caterpillar – Maintains dividend (15 Dec)", url: "https://www.caterpillar.com/en/news/corporate-press-releases/h/caterpillar-inc-maintains-dividend-december-2026.html" },
    ],
  },
  UNH: {
    headline: "2027 profit outlook edges estimates, but revenue outlook trails",
    addNews: [
      { date: "15 Dec", text: "Guided 2027 adjusted EPS above $23.50 (slightly above estimates) on revenue above $457B (below the ~$463B expected). It also lifted its 2026 adjusted EPS outlook to about $20.75." },
      { date: "16 Dec", text: "Closed at $338.88, down ~18% in a month." },
    ],
    keyPoints: [
      "2027 adjusted EPS floor of $23.50 is ~13% above the 2026 estimate",
      "Shares trade at ~14× the 2027 EPS floor",
      "Medicare Advantage pricing and costs are still the big swing factors",
    ],
    extraSources: [{ title: "StockAnalysis – UnitedHealth 2027 outlook", url: "https://stockanalysis.com/news/unitedhealth-2027-outlook-profit-beats-revenue-trails/" }],
  },
  BA: {
    headline: "Hit a 52-week low after a 777X engine fix failed testing",
    addNews: [
      { date: "14 Dec", text: "Fell 5.4% to a 52-week low after a proposed fix for an engine durability issue on its new widebody jet failed validation testing." },
      { date: "13 Dec", text: "Reports said Vietnam's Sun PhuQuoc Airways could order up to 20 Boeing 777X jets (~$19.5B)." },
      { date: "16 Dec", text: "Closed at $150.52, RSI ~30 (oversold)." },
    ],
    keyPoints: [
      "Down ~30% this year; missed its 500-delivery 737 target for 2026",
      "Full-year free cash flow (due Jan 2027) is the key number",
      "Order wins continue, but certification delays keep costing cash",
    ],
    extraSources: [
      { title: "Unusual Whales – Boeing falls 5.4% on engine fix", url: "https://unusualwhales.com/news/boeing-stock-falls-widebody-engine-fix-fails-validation-2026-12-14" },
      { title: "Trefis – Why did Boeing stock move so much?", url: "https://www.trefis.com/stock/ba/articles/635123/why-did-boeing-stock-move-so-much/2026-12-15" },
    ],
  },
  NVA: {
    headline: "Joined the Russell 2000, then gave back the spike: down 30% in a week",
    addNews: [
      { date: "9 Dec", text: "Jumped 13% to $3.18 ahead of investor conferences and its 11 Dec addition to the Russell 2000 and 3000." },
      { date: "16 Dec", text: "Closed at $2.23, down ~30% in a week. Thin, retail-driven trading means very big swings." },
    ],
    keyPoints: [
      "Added to the Russell 2000/3000 on 11 Dec",
      "ThinkEquity Buy, $10 target; insiders bought shares in October",
      "Still pre-revenue: the antimony plant schedule is what matters",
    ],
    extraSources: [
      { title: "Kalkine – Nova Minerals weekly gain (9 Dec)", url: "https://kalkine.com.au/news/mining/can-nova-minerals-nyseamericannva-extend-a-3250-weekly-gain-as-antimony-work-moves-forward" },
      { title: "Proactive – Nova joins the Russell 2000", url: "https://proactiveinvestors.com/companies/news/1103191" },
    ],
  },
  NVO: {
    headline: "Oral Wegovy launches in Denmark and Sweden this month; the stock is stuck near $40",
    addNews: [
      { date: "7 Dec", text: "Novo said oral Wegovy launches in Denmark on 21 Dec and Sweden on 24 Dec." },
      { date: "1 Dec", text: "BofA downgraded Novo to Underperform. Novo is cutting more jobs and keeps buying back shares." },
      { date: "16 Dec", text: "Closed at $39.61, near the middle of its $35–64 range." },
    ],
    extraSources: [
      { title: "Finviz – Novo launches oral Wegovy in Denmark and Sweden", url: "https://finviz.com/news/430478/novo-nordisk-to-launch-oral-wegovy-in-denmark-and-sweden-in-december" },
      { title: "RTTNews – Novo job cuts; BofA downgrade", url: "https://www.rttnews.com/3719829/novo-nordisk-cuts-additional-jobs-in-denmark-strategy-unit-amid-restructuring-efforts.aspx" },
    ],
  },
  LI: {
    addNews: [
      { date: "1 Dec", text: "Delivered 45,250 vehicles in November; cumulative deliveries passed 1.9M. A right-hand-drive Li MEGA debuts in Thailand in December." },
      { date: "16 Dec", text: "Fell 3.9% to $11.31 after a 4% gain on 14 Dec." },
    ],
    extraSources: [{ title: "Finviz – Li Auto November deliveries", url: "https://finviz.com/news/428259/li-auto-reports-november-deliveries-of-45250-vehicles-as-cumulative-volumes-surpass-19-million-units" }],
  },
  GFS: {
    addNews: [
      { date: "9 Dec", text: "Finalized a $300M US Department of Commerce R&D award for silicon photonics." },
      { date: "16 Dec", text: "Jumped 4.6% to $37.59 as chip stocks bounced. A $0.12 dividend is payable 14 Jan 2027 (record date 22 Dec)." },
    ],
    extraSources: [{ title: "GlobalFoundries – $300M silicon photonics award", url: "https://finviz.com/news/431720/globalfoundries-and-us-department-of-commerce-finalize-300-million-rd-award-to-advance-american-silicon-photonics-leadership" }],
  },
  INO: {
    addNews: [
      { date: "10 Nov", text: "Q3 loss of $0.23 a share missed the $0.20 estimate, on $0.3M revenue." },
      { date: "16 Dec", text: "Closed at $1.35, down ~9% in a week. Early-launch sales numbers are the next test." },
    ],
    extraSources: [{ title: "Earnings Whispers – Inovio Q3 2026", url: "https://www.earningswhispers.com/epsdetails/INO/202609" }],
  },
  AKAM: {
    addNews: [
      { date: "3 Dec", text: "Jumped ~9% after the NSA urged a move to post-quantum encryption, lifting security stocks." },
      { date: "7 Dec", text: "Announced a new wave of enterprise deployments on Akamai Cloud as AI workloads move into production." },
      { date: "16 Dec", text: "Closed at $110.35, up ~31% in a month." },
    ],
    keyPoints: [
      "Cloud Infrastructure Services revenue +34% in Q3 (to $109M)",
      "Targets 2027 total revenue growth of 17–22% (FX-adjusted) and more than $7B revenue in 2028",
      "Consensus target ~$127 (Benzinga)",
    ],
    extraSources: [
      { title: "Akamai – Q3 2026 results", url: "https://www.morningstar.com/news/globe-newswire/9871603/akamai-reports-third-quarter-2026-financial-results" },
      { title: "Akamai – Cloud adoption wave (7 Dec)", url: "https://finviz.com/news/430485/production-ai-scaling-real-time-edge-analytics-and-cloud-migrations-drive-global-adoption-of-akamai-cloud" },
    ],
  },
  NEXN: {
    addNews: [
      { date: "23 Nov", text: "Partnered with DISH Media to give advertisers more premium TV inventory." },
      { date: "16 Dec", text: "Closed at $9.56. Analysts' average target is about $14.54 (9 analysts, Buy)." },
    ],
    extraSources: [{ title: "StockAnalysis – NEXN analyst consensus", url: "https://stockanalysis.com/stocks/TRMR" }],
  },
  LAES: {
    headline: "Gave back 25% in one day after a 160% month; short-seller report and dilution worries",
    addNews: [
      { date: "9–10 Dec", text: "Signed long-term purchase, license and development deals with Texas Instruments. Guided FY2026 revenue to at least $28.5M and FY2027 to $45–55M." },
      { date: "11 Dec", text: "Said Q4 revenue would be about $12M, at the low end of its $11–20M range. A Fugazi Research short report raised funding and dilution concerns." },
      { date: "16 Dec", text: "Fell 25% to $3.00 after announcing a $150M share sale priced at $3.00. It's still up ~160% in a month." },
    ],
    keyPoints: [
      "2027 revenue guide of $45–55M (58–93% growth)",
      "Planned QuintessenceLabs deal partly paid in new shares",
      "Extreme volatility: 60-day HV ~154%; daily 20%+ moves are common",
    ],
    extraSources: [
      { title: "SEALSQ – FY2026/FY2027 guidance", url: "https://finviz.com/news/432604/sealsq-expects-fy2026-revenue-of-at-least-285-million-increasing-by-56-as-compared-to-fy2025-announced-initial-fy2027-guidance-with-revenue-expected-to-be-between-45-million-and-55-million" },
      { title: "Finviz – Q4 revenue expectations narrow; short report", url: "https://finviz.com/news/432718/sealsq-shares-fall-33-as-fourth-quarter-revenue-expectations-narrow-to-12-million" },
    ],
  },
  NVDA: {
    headline: "Halved from its October record in 49 sessions; China shipments paused",
    addNews: [
      { date: "9 Dec", text: "Filed its delayed quarterly report, confirming third-quarter sales of $116B." },
      { date: "15 Dec", text: "Closed at $119.22, 50% below the 6 Oct record, after reports that it paused shipments of some China-compliant chips." },
      { date: "16 Dec", text: "Bounced 3.4% to $123.28." },
    ],
    keyPoints: [
      "Trailing P/E ~13 after the fall; business still growing fast",
      "Overhangs: financing of AI data centres, China exports and reporting/governance questions",
      "Beta ~2.5: it now swings like a small-cap",
    ],
    extraSources: [
      { title: "Techi – Nvidia falls below half its record", url: "https://www.techi.com/nvidia-stock-falls-below-half-record-fastest-since-2000/" },
      { title: "FinanceBuzz – Nvidia files delayed 10-Q", url: "https://financebuzz.com/news/nvidia-stock-falls-despite-sales" },
    ],
  },
  AAPL: {
    addNews: [
      { date: "9 Dec", text: "Appealed the European Commission's €1.84B antitrust fine." },
      { date: "10 Dec", text: "Fell 3% to $341.43 on rate-hike worries, but still up ~25% this year and the best of the 'Magnificent Seven'." },
      { date: "16 Dec", text: "Closed at $326.57, down ~7% in a week." },
    ],
    extraSources: [{ title: "FinanceFeeds – Apple drops 3% but leads the pack", url: "https://financefeeds.com/apple-stock-drops-3-but-still-leads-the-pack/" }],
  },
  TSLA: {
    addNews: [
      { date: "7 Dec", text: "Fell 10.4% after a filing said merger talks with SpaceX had ended over terms including valuation." },
      { date: "14 Dec", text: "Rose 3.8% to $362.57 on reports about FSD in China." },
      { date: "16 Dec", text: "Closed at $363.56." },
    ],
    extraSources: [
      { title: "Trefis – What moved Tesla stock on Monday (7 Dec)", url: "https://www.trefis.com/stock/tsla/articles2/632237/what-moved-tesla-stock-on-monday/2026-12-08" },
      { title: "Gotrade – Tesla rises on FSD China reports (14 Dec)", url: "https://www.heygotrade.com/en/news/tesla-tsla-stock-news-december-15-2026/" },
    ],
  },
};
