// Bagz v2.4.0 – research updates layered on top of the base analyses in seed.js.
// VKTX, RBLX, PSQL researched 16 Dec 2026 (to the 15 Dec close); the others 15 Dec 2026.
// Fields here override the base entry; extraWhy / extraCatalysts / extraRisks / extraSources are added to it.
// exitPlan (RBLX, VKTX) powers the "Exit strategy & volatility" block on the stock card.

export const UPDATE_DATE = "2026-12-15T15:00:00.000Z"; // 15 Dec 2026, 11:00 PM SGT

export const UPDATES = {
  VKTX: {
    updatedAt: "2026-12-16T17:00:00.000Z",
    headline: "Holding just above $40 on AbbVie talk, but there's still no bid; keep the exit plan tight",
    news: [
      { date: "9–10 Dec", text: "Rose about 13% and then about 16% on reports that AbbVie jets had made repeated trips to San Diego, where Viking is based. Zacks noted the trips have other possible explanations: AbbVie already has San Diego R&D and a new deal with Halozyme there." },
      { date: "Early Dec", text: "AbbVie's chief scientific officer told the Piper Sandler conference that AbbVie is looking outside the company for obesity drugs, including oral ones. That comment started the takeover talk." },
      { date: "14 Dec", text: "Rose as much as 9.3% during the day and closed at $39.69, about 33% above where it was when the talk started on 9 Dec. Neither company has confirmed any talks or offer." },
      { date: "15 Dec", text: "Closed at $40.13 (+1.1%), just below the 20-day high of $41.70 and the 52-week high of $43.10." },
    ],
    keyPoints: [
      "Closed at $40.13 on 15 Dec, about 68% above the October low of $23.82",
      "No confirmed bid; earlier Pfizer takeover rumours came to nothing",
      "Biotech takeover lesson: buying after a deal is announced has often earned only a few percent",
      "Exit plan: trim at $41.7–43.1, trailing stop near $34, exit on a close below $32.4",
    ],
    extraWhy: "Update, 16 Dec: the takeover talk is still only talk. The idea started with AbbVie saying it wants outside obesity drugs, and it was amplified by flight-tracking posts. Zacks points out that AbbVie's San Diego R&D site and its Halozyme deal could explain the jet visits. The stock is holding around $40 and hasn't pulled back much, so the market still believes a deal is possible. Two other points: Pfizer rumours about Viking earlier came to nothing, and a Stocktwits review of 2026 biotech deals found that people who bought after a deal was announced usually made very little. We keep BUY with low conviction for the long-term VK2735 story, but holders should follow the exit plan below rather than bet everything on a bid.",
    extraRisks: [
      { risk: "Rumour unwind", scenario: "No bid materialises and the takeover premium fades, taking the shares back toward pre-rumour levels around $30–35.", warningSign: "A close back below the 20-day average (~$32) on rising volume.", severity: "High" },
    ],
    analystView: "MarketBeat: 1 Strong Buy, 9 Buy and 2 Hold ratings; average 12-month target about $93. Motley Fool (13 Dec) still sees the main value in VK2735's Phase 3 programme, not the takeover talk.",
    extraSources: [
      { title: "Zacks – VKTX jumps 13% on AbbVie buyout rumors", url: "https://www.zacks.com/stock/news/3043710/vktx-stock-jumps-13-on-rumors-of-buyout-interest-from-abbvie" },
      { title: "TokenPost – Viking up as much as 9.3% (14 Dec)", url: "https://www.tokenpost.com/news/business/74712" },
      { title: "Stocktwits – 9 biotech takeover bets in 2026", url: "https://stocktwits.com/news-articles/markets/equity/vktx-stock-abbvie-buzz-9-biotech-takeover-bets-investors-careful/cN5ZoqFR9D1" },
      { title: "Motley Fool – Viking rebounded 41% (13 Dec)", url: "https://www.fool.com/investing/2026/12/13/viking-therapeutics-has-rebounded-41-in-recent-weeks-heres-my-honest-take-on-whether-the-stock-is-still-a-buy/" },
      { title: "BigGo – AbbVie jet sightings fuel takeover chatter", url: "https://finance.biggo.com/news/674362c2-c8f3-44a8-a80b-b09726144e3e" },
    ],
    exitPlan: {
      asOf: "Close 15 Dec 2026 ($40.13)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "94% / 106%", note: "Annualised. Well above its 1-year average of ~71%" },
        { label: "ATR (14-day)", value: "$2.54 (6.3%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.08", note: "Most of its moves are company-specific, not market-driven" },
        { label: "Implied vol", value: "n/a", note: "No current reading found; last seen 56.8% (4 Nov, before the rally)" },
        { label: "Expected 1-month move", value: "±$12 (±31%)", note: "Estimated from 60-day HV, since IV is unavailable" },
        { label: "Max drawdown (1y)", value: "−42.5%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$41.7–43.1", why: "The 20-day high and the 52-week high, where sellers stepped in before." },
        { action: "Hold 1/3 for the event", level: "—", why: "Keep exposure in case a bid is confirmed; a deal would set a new price." },
        { action: "Trailing stop on the rest", level: "~$34.0", why: "3× ATR below the 20-day high (chandelier stop), close to the $35 offering price." },
        { action: "Exit trigger", level: "Close < $32.4", why: "Losing the 20-day average would signal the rumour premium is fading." },
      ],
      notes: [
        "Gap risk: a stop order will NOT protect you from an overnight gap. If the rumour is denied, the shares could open well below the stop.",
        "If a deal is announced at a fixed cash price, the shares usually trade just under the offer. Selling then avoids deal-break risk.",
        "Position sizing: at ~$6 risk per share to the stop, cap the position so a stop-out costs you no more than 1–2% of your portfolio.",
      ],
    },
  },

  RBLX: {
    updatedAt: "2026-12-16T17:00:00.000Z",
    headline: "Video ads go live and the chart breaks out, but it's stretched after a 38% month",
    news: [
      { date: "11 Dec", text: "CEO David Baszucki sold 66,896 shares (~$4.86M), one of several sales made under his pre-set trading plan." },
      { date: "14 Dec", text: "Wedbush kept Hold ($70) and Jefferies kept Sell ($45). Roblox told developers that pre-roll video ads would start on 15 Dec." },
      { date: "15 Dec", text: "Roth raised its target to $85 from $54 (Buy). Skippable pre-roll ads began for a small share of mobile players in free games; Plus subscribers and paid games are excluded. Closed at $71.65 (+1.6%), trading between $67.69 and $72.81." },
      { date: "15 Dec", text: "Some developers worry that ads they can't switch off could break licensing deals. Games that need technical changes won't show the ads until 15 Feb 2027." },
      { date: "16 Dec", text: "Gave back some gains during the day, trading around $68–72." },
    ],
    keyPoints: [
      "Pre-roll ads are now live for a small group of mobile players; creators keep 70% of the ad revenue",
      "FXEmpire: chart broke out of a head-and-shoulders bottom, with targets of $79.95 and $95.62",
      "Support at ~$66 and ~$59: shallow pullbacks are possible after this run",
      "Exit plan: trim at $74–75 and $80–86, trailing stop near $63",
    ],
    extraWhy: "Update, 16 Dec: the ads have started on schedule. Roblox will test them with a small group for a few weeks before widening the rollout, so meaningful revenue is a 2027 story. Some creators are unhappy because they can't switch the ads off. On the chart, FXEmpire sees a completed head-and-shoulders bottom with targets near $80 and $95, but also calls the stock extended, with support around $66 and then $59. Bookings are still guided down 10–15% for Q4 (results in February). We keep HOLD. For holders, the plan below still applies: take some profit into strength and trail a stop on the rest.",
    extraCatalysts: [
      { event: "Pre-roll ads widen", timing: "Late Dec 2026 – 15 Feb 2027", impact: "Positive", detail: "Wider rollout after a few weeks of testing; games that need technical changes get ads from 15 Feb 2027." },
      { event: "Q4 2026 results", timing: "Feb 2027", impact: "Neutral", detail: "Bookings are guided down 10–15% year on year; early ad revenue and the AI Build tool are the things to watch." },
    ],
    extraRisks: [
      { risk: "Momentum reversal", scenario: "The stock unwinds part of a 38% one-month rally on soft holiday data or Q4 guidance.", warningSign: "A close below the 20-day average.", severity: "Medium" },
    ],
    analystView: "Google Finance (15 Dec): Roth Buy $85, Piper Sandler Buy $86, JPMorgan Buy $80, Wedbush Hold $70, Stifel Hold $50, Jefferies Sell $45, TD Cowen Hold $40. Investing.com says the stock screens as overvalued against its fair-value model.",
    extraSources: [
      { title: "Roblox DevForum – Pre-roll ads announcement", url: "https://devforum.roblox.com/t/pre-roll-ads-a-new-way-to-earn-on-roblox/5032249" },
      { title: "Particle – Roblox begins mandatory pre-roll ads", url: "https://particle.news/story/roblox-begins-mandatory-preroll-video-ads-in-free-mobile-games" },
      { title: "FXEmpire – RBLX breakout targets $95 (15 Dec)", url: "https://www.fxempire.com/forecasts/article/roblox-rblx-price-forecast-breakout-targets-95-as-pullbacks-beckon-1652688" },
      { title: "Investing.com – CEO sells $4.86M of stock", url: "https://ca.investing.com/news/stock-market-news/roblox-ceo-david-baszucki-sells-486-million-in-stock-93CH-5013486" },
      { title: "Google Finance – RBLX analyst table", url: "https://www.google.com/finance/quote/RBLX:NYSE" },
    ],
    exitPlan: {
      asOf: "Close 15 Dec 2026 ($71.65)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "59% / 75%", note: "Annualised. Calmer than its 1-year average of ~76%" },
        { label: "ATR (14-day)", value: "$3.74 (5.2%)", note: "Typical daily range; 15 Dec range was $5.1" },
        { label: "Beta vs S&P 500", value: "1.52", note: "Tends to move ~1.5× the market" },
        { label: "Implied vol", value: "69.2%", note: "Options expiring 18 Dec (Unusual Whales); IV rank 34" },
        { label: "Expected 1-month move", value: "±$14 (±20%)", note: "From implied vol: price × IV × √(21/252)" },
        { label: "Max drawdown (1y)", value: "−59.4%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$74–75", why: "The 20-day high of $74.37 and the early-December resistance zone." },
        { action: "Trim 1/3", level: "$80–86", why: "The cluster of analyst targets (BofA/JPM $80, Roth $85, Piper $86) and FXEmpire's first chart target ($79.95)." },
        { action: "Trailing stop on the rest", level: "~$63", why: "3× ATR below the 20-day high (chandelier stop), just under the $66 support; raise it as new highs print." },
        { action: "Exit trigger", level: "Close < ~$59", why: "A break of the 20-day average and the second support level would end the short-term uptrend." },
      ],
      notes: [
        "Overbought: RSI in the 70s and the price ~35% above its 50-day average. Pullbacks of 10–15% are common after runs like this.",
        "Event risk: Q4 results (around Feb 2027) are the next big move; options usually price a large one-day swing.",
        "Position sizing: at ~$8 risk per share to the stop, cap the position so a stop-out costs no more than 1–2% of your portfolio.",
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
    updatedAt: "2026-12-16T17:00:00.000Z",
    headline: "Holding its 30% spike: up another 4.5% to $6.52 on 3–4× normal volume",
    news: [
      { date: "3 Dec", text: "Jumped about 17% to $5.32 as quantum stocks rallied after the NSA urged organisations to move to post-quantum encryption immediately." },
      { date: "7 Dec", text: "Pasqal's processors and emulators became available on qBraid's cloud platform, which has more than 35,000 developers." },
      { date: "14 Dec", text: "Rose ~30% to $6.24, its biggest one-day gain since listing. The only same-day item was being shortlisted with 11 others for Israel's 'Project Nexus' quantum tender; Tickeron called it too small to explain the jump." },
      { date: "15 Dec", text: "Rose another 4.5% to $6.52, trading between $5.82 and $7.00, on about 3M shares versus ~0.9M normally (Morningstar). Market value ~$1.38B." },
    ],
    keyPoints: [
      "Up ~36% in two days ($4.81 → $6.52) with no company news",
      "Valued at ~67× sales on Q3 revenue of €3.3M (down from €5.7M a year earlier)",
      "€312.8M cash at 30 Sep: long runway, but heavy dilution potential from warrants and convertibles",
      "Five Buy ratings (Cantor, StoneX, Needham, Canaccord, Roth); none Sell",
    ],
    extraWhy: "Update, 16 Dec: the spike hasn't faded yet. Pasqal added another 4.5% on 15 Dec on about three times normal volume, though it swung widely during the day ($5.82–7.00). There is still no company news behind the move, and Morningstar puts the price at about 67× sales. The quantum group as a whole is rallying, which raises the risk of a sharp drop when sentiment turns. The balance sheet is solid (€312.8M cash), but warrants and convertible bonds could add a lot of new shares. HOLD with low conviction. If you own it, consider taking some profit into spikes like this. If you don't, avoid chasing: the stock averages daily swings of more than 5%.",
    extraRisks: [
      { risk: "Spike reversal", scenario: "A two-day 36% jump without news fades as quickly as it came.", warningSign: "A close back below $5.80 (the 15 Dec low).", severity: "High" },
      { risk: "Dilution", scenario: "Warrant exercises and conversion of the March 2026 convertible bonds add new shares on rallies.", warningSign: "New 424B3/6-K filings or large share-count increases.", severity: "Medium" },
    ],
    analystView: "Quiver Quant: Buy ratings from Cantor Fitzgerald (Overweight), StoneX, Needham, Canaccord Genuity and Roth; no Sell ratings. FactSet average target about $12.37 (Fox Business).",
    extraSources: [
      { title: "Morningstar – PSQL quote (15 Dec close)", url: "https://www.morningstar.com/stocks/xnas/psql/quote" },
      { title: "Tickeron – Why PSQL is up 22% (Project Nexus)", url: "https://tickeron.com/blogs/why-is-pasqal-holding-sa-psql-stock-up-22-45-today-63521/" },
      { title: "Kalkine – Pasqal leaps 29% (14 Dec)", url: "https://kalkine.com/news/technology/why-did-pasqal-leap-29-to-about-usd-620-as-quantum-stocks-led-mondays-market-movers-and-what-does-it-mean-for-pasqal-holding-nasdaqpsql" },
      { title: "Finviz – Pasqal on qBraid's platform (7 Dec)", url: "https://finviz.com/news/430585/pasqal-expands-access-to-its-neutral-atom-quantum-computers-through-qbraids-platform" },
      { title: "Quiver Quant – PSQL analyst ratings", url: "https://www.quiverquant.com/news/Pasqal+Launches+CoPaNA+European+Defence+Fund+Project+to+Advance+Fault-Tolerant+Quantum+Computing" },
    ],
  },
};

import { LATEST, LATEST_DATE } from "./latest.js";
import { DEC21, DEC21_DATE } from "./dec21.js";

function layer(base, u, date) {
  if (!u) return base;
  const { extraWhy, extraCatalysts, extraRisks, extraSources, addNews, updatedAt, ...over } = u;
  const b = { ...base, ...over }; // a layer can replace whole lists (whyThisCall, catalysts, risks…) or add to them
  return {
    ...b,
    news: addNews ? [...addNews, ...(b.news || [])].slice(0, 6) : b.news,
    whyThisCall: extraWhy ? [extraWhy, ...(b.whyThisCall || [])] : b.whyThisCall,
    catalysts: [...(extraCatalysts || []), ...(b.catalysts || [])],
    risks: [...(extraRisks || []), ...(b.risks || [])],
    sources: [...(extraSources || []), ...(b.sources || [])],
    updatedAt: updatedAt || date,
  };
}

export function applyUpdate(base, symbol) {
  if (!base) return base;
  const first = layer(base, UPDATES[symbol], UPDATE_DATE);
  const second = layer(first, LATEST[symbol], LATEST_DATE);
  return layer(second, DEC21[symbol], DEC21_DATE);
}
