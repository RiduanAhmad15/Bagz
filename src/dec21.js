// Bagz v2.6.0 – 21 Dec 2026 deep-dive for RBLX, VKTX, NKE, BCRX, SE, HQ and LAES.
// Levels and volatility use the close of Fri 18 Dec 2026. Moves dated 21 Dec are INTRADAY (US market still open when written).
// Layered on top of seed.js + updates.js + latest.js by applyUpdate().

export const DEC21_DATE = "2026-12-21T20:40:00.000Z"; // 21 Dec 2026, 9:40 PM CET

const SIZING = "Position sizing: cap the position so that a stop-out costs no more than 1–2% of your portfolio.";
const INTRADAY = "Moves dated 21 Dec are intraday, taken before the US close; the price on this card updates to the final close automatically.";
const IV_NA = { label: "Implied vol", value: "n/a", note: "No current reading found; historical volatility used instead" };

export const DEC21 = {
  RBLX: {
    headline: "Breaks out above $75 on a holiday user surge and an $84 target; first trim level reached",
    addNews: [
      { date: "21 Dec", text: "Up about 7% to ~$77 during the day after Oppenheimer raised its target to $84 from $55 (Outperform). Reddit and Meta rose too." },
      { date: "21 Dec", text: "Average concurrent users in the week of 14 Dec ran 24% above the pre-Thanksgiving level. Two new games drove 44% of that increase; without them it was 13.5%." },
      { date: "18 Dec", text: "Closed at $71.85, up ~52% in a month." },
    ],
    keyPoints: [
      "Through the $74.37 ceiling intraday on 21 Dec; it needs a close above it to confirm",
      "Users are recovering, but Q4 bookings are still guided down 10–15%",
      "First trim level ($74–75) reached; next zone is $80–86",
      "Raise the trailing stop to ~$67; exit on a close below ~$63",
    ],
    extraWhy: "Update, 21 Dec: the user numbers are finally improving. Holiday concurrency is well ahead of the pre-Thanksgiving level, whereas the same week last year showed a small decline. That's the first real evidence against the 'engagement is fading' worry. But two new hits did much of the work, and more players doesn't automatically mean more spending: paying users fell 16% in Q3 and Q4 free cash flow is guided negative. The price has also run ahead of the evidence, with the stock up ~52% in the month to Friday and RSI already 72 before today's jump. We keep HOLD with medium conviction. Holders can take some profit here and let the rest run. New buyers should wait for a pullback or for the February results.",
    catalysts: [
      { event: "Pre-roll ads widen", timing: "Late Dec 2026 – 15 Feb 2027", impact: "Positive", detail: "Wider rollout after a few weeks of testing; games that need technical changes get ads from 15 Feb 2027." },
      { event: "Q4 2026 results", timing: "~4 Feb 2027 (est.)", impact: "Mixed", detail: "Shows whether the holiday user surge turned into bookings. Guide: $1.89–2.00B, down 10–15%." },
      { event: "Big game launches (incl. GTA)", timing: "2026–27", impact: "Negative", detail: "Management flagged GTA's impact on engagement as uncertain." },
      { event: "AI creation tools & 18+ push", timing: "Ongoing", impact: "Positive", detail: "More content and older users could lift spend per user." },
    ],
    analystView: "Oppenheimer Outperform $84 (21 Dec, from $55). Also: Piper Sandler Buy $86, Roth Buy $85, JPMorgan Overweight $80, Morgan Stanley Overweight $68, Wedbush Hold $70, Stifel Hold $50, Jefferies Sell $45. The $40-plus gap between the highest and lowest targets shows how split opinion is.",
    bottomLine: "Users are coming back, but bookings haven't yet. HOLD: take some profit into strength, trail a stop on the rest and let February's results decide.",
    extraSources: [
      { title: "GuruFocus – Oppenheimer raises RBLX target (21 Dec)", url: "https://www.gurufocus.com/news/9265999/why-roblox-rblx-stock-is-up-today-oppenheimer-raises-price-target" },
      { title: "TradingNEWS – Holiday user surge & levels (21 Dec)", url: "https://www.tradingnews.com/news/roblox-stock-price-forecast-rblx-rips-7-to-76-90-on-holiday-user-surge-87-28-usd-high-in-sight" },
      { title: "MarketBeat – RBLX analyst actions (21 Dec)", url: "https://www.marketbeat.com/instant-alerts/price-roblox-nyse-rblx-shares-up-75-should-you-buy-2026-12-21/" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($71.85); ~$77 intraday 21 Dec",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "52% / 75%", note: "Annualised, to 18 Dec" },
        { label: "ATR (14-day)", value: "$3.60 (5.0%)", note: "Typical daily range; 21 Dec moved about 1.5× that" },
        { label: "Beta vs S&P 500", value: "1.49", note: "Tends to move ~1.5× the market" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$16 (±22%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−59.3%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3 (reached)", level: "$74–75", why: "The old 20-day high of $74.37, cleared intraday on 21 Dec." },
        { action: "Trim 1/3", level: "$80–86", why: "The cluster of analyst targets (JPMorgan $80, Oppenheimer $84, Roth $85, Piper $86)." },
        { action: "Trailing stop on the rest", level: "~$67", why: "3× ATR below the ~$77.8 intraday high; raised from ~$63." },
        { action: "Exit trigger", level: "Close < ~$63", why: "The 20-day average ($62.68). Losing it would end the short-term uptrend." },
      ],
      notes: [
        "A fall back below ~$72 would mean the breakout failed. That's an early warning before the stop.",
        "Overbought: 10–15% pullbacks are normal after a run like this.",
        SIZING, INTRADAY,
      ],
    },
  },

  VKTX: {
    headline: "Takeover hopes collapse: down about 25% as AbbVie buys a rival obesity drug instead",
    addNews: [
      { date: "21 Dec", text: "Fell about 27% to ~$28.40 during the day after AbbVie licensed RAY1225, an obesity drug from China's Raynovent, for $150M upfront and up to about $2.05B in milestones." },
      { date: "21 Dec", text: "RAY1225 is a GLP-1/GIP injection taken every two weeks. In a Phase 3 trial in China, the top dose cut body weight by 22.2% at week 52 (placebo: 1.8%)." },
      { date: "18 Dec", text: "Closed at $38.78, down 2.7%, before the news." },
    ],
    keyPoints: [
      "The AbbVie takeover premium is gone; no setback was reported for Viking's own drug",
      "The previous plan's ~$34 stop was gapped: the shares opened at $32.50",
      "Phase 3 VANQUISH results are due in the second half of 2027",
      "$960M cash (30 Sep) funds the trials for now",
    ],
    whyThisCall: [
      "Update, 21 Dec: the bid story is over, at least with AbbVie. It chose to license a rival drug that works the same way as VK2735 (GLP-1/GIP) and is further ahead, having already reported Phase 3 results in China. That hurts Viking twice: the most talked-about buyer is gone, and a well-funded competitor with less frequent dosing has arrived. The two drugs can't be compared directly, because RAY1225's trial enrolled only Chinese patients.",
      "What hasn't changed is Viking's own programme. Nothing negative was reported about VK2735, both Phase 3 programmes are still running and it had $960M of cash at 30 September. Our BUY was always for the drug, not for a bid, so we keep it at low conviction. But there's no rush: the main readout is due only in the second half of 2027, and stocks that lose a takeover premium often drift for weeks. If you're interested, build a small position in stages. If you bought for the takeover, that reason no longer exists.",
      "The clinical case: in Phase 2 VENTURE analyses, 74% of injected patients dropped at least one BMI class in 13 weeks, and the maintenance study showed patients kept 83–97% of their weight loss on every-other-week shots and 82–90% on monthly shots. The Q3 net loss widened to $183M as trials scale, so more fundraising is possible before launch.",
    ],
    catalysts: [
      { event: "VANQUISH extension studies start", timing: "Q1 2027", impact: "Positive", detail: "Long-term safety and efficacy data that could support labelling." },
      { event: "VK3019 (amylin) multiple-dose study", timing: "Q1 2027", impact: "Positive", detail: "A next-generation option beyond VK2735." },
      { event: "VANQUISH Phase 3 results", timing: "H2 2027", impact: "Mixed", detail: "The key make-or-break event for the stock." },
      { event: "Partnership", timing: "Any time", impact: "Positive", detail: "The CEO has said Viking is open to partnering with a large drugmaker, but nothing has been announced." },
    ],
    risks: [
      { risk: "Phase 3 disappointment", scenario: "Weight loss or tolerability in VANQUISH falls short of Phase 2 or of competitors.", warningSign: "High discontinuation rates or safety signals in updates.", severity: "High" },
      { risk: "A more crowded market", scenario: "AbbVie takes RAY1225 global while Lilly and Novo lock in prescribers and payers.", warningSign: "AbbVie starts global Phase 3 trials quickly.", severity: "High" },
      { risk: "Fewer buyers or partners", scenario: "Large drugmakers fill their obesity gaps elsewhere, leaving Viking to launch alone.", warningSign: "More licensing deals that pass Viking by.", severity: "High" },
      { risk: "Cash burn and dilution", scenario: "Running several Phase 3 trials drains cash, and any raise now happens at a lower share price.", warningSign: "Quarterly losses rising well above $183M.", severity: "Medium" },
    ],
    analystView: "MarketBeat (21 Dec): 1 Strong Buy, 9 Buy, 2 Hold; average target $93.36. Those ratings may not yet reflect the AbbVie deal, so expect some targets to change.",
    bottomLine: "The takeover trade is over; the drug story isn't. BUY with low conviction, only as a small, staged, high-risk position ahead of the H2 2027 readout.",
    extraSources: [
      { title: "Yahoo Finance – Viking plummets on AbbVie deal (21 Dec)", url: "https://finance.yahoo.com/markets/stocks/article/viking-therapeutics-stock-plummets-as-abbvie-signs-deal-for-chinese-obesity-drug-194239554.html" },
      { title: "Parameter – AbbVie backs Raynovent's RAY1225 (21 Dec)", url: "https://parameter.io/viking-therapeutics-vktx-stock-drops-23-as-abbvie-backs-raynovent-obesity-drug/" },
      { title: "MarketBeat – VKTX gaps down (21 Dec)", url: "https://www.marketbeat.com/instant-alerts/price-viking-therapeutics-nasdaq-vktx-shares-gap-down-should-you-sell-2026-12-21/" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($38.78); ~$28.40 intraday 21 Dec",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "94% / 81%", note: "To 18 Dec. The 21 Dec drop will push this higher" },
        { label: "ATR (14-day)", value: "$2.37 (6.1%)", note: "To 18 Dec; the 21 Dec fall was over 4× that" },
        { label: "Beta vs S&P 500", value: "1.01", note: "Most of its moves are company-specific" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$7 (±24%)", note: "From 60-day HV on ~$28.40; probably too low after today" },
        { label: "Max drawdown (1y)", value: "−42.5%", note: "To 18 Dec" },
      ],
      levels: [
        { action: "Old stop (triggered)", level: "~$34", why: "The shares gapped from $38.78 to a $32.50 open, so a stop order would have filled well below $34." },
        { action: "Trim on a rebound", level: "$32.4–34.4", why: "The 200-day ($32.44) and 20-day ($34.39) averages, where trapped buyers may sell." },
        { action: "Support to watch", level: "$24–25", why: "The 20-day low of $24.67, close to the 52-week low." },
        { action: "Exit trigger", level: "Close < $23.8", why: "A new 52-week low would mean the market is cutting the value of the drug itself, not just the bid." },
      ],
      notes: [
        "If you held for the takeover, the reason for the trade is gone. Decide afresh whether you want to own the drug story.",
        "This is the gap risk the earlier plan warned about: stops don't protect against overnight news.",
        SIZING, INTRADAY,
      ],
    },
  },

  NKE: {
    conviction: "Low",
    headline: "Q2 miss: sales down 11%, China down 29%; shares hit a 52-week low",
    addNews: [
      { date: "18 Dec", text: "Fell 6.7% to $31.75, touching a 52-week low of $31.71 on about 56M shares, well above normal." },
      { date: "17 Dec", text: "Fiscal Q2: revenue $11.02B (−11%) versus ~$11.15B expected; EPS $0.37 versus $0.38–0.39 expected and $0.53 a year ago." },
      { date: "17 Dec", text: "Reaffirmed fiscal 2027: revenue down by a high-single-digit percentage and adjusted EPS of $1.15–1.35. Cost programme 'Pace' targets ~$2.5B of yearly savings by FY2031." },
    ],
    keyPoints: [
      "Every region shrank: North America −8%, EMEA −12%, Greater China −29%",
      "Sportswear −16% and Jordan −13%; Performance Sports was flat",
      "Gross margin edged up to 40.8% and inventory fell 3%",
      "The ~$1.64 yearly dividend is more than this year's expected EPS",
    ],
    whyThisCall: [
      "Update, 21 Dec: this was the checkpoint we were waiting for, and it didn't pass. Sales fell 11%, faster than Q1's 4% drop, and no region grew. Nike is deliberately cutting supply of Sportswear and Jordan and resetting its China stores and websites, so part of the decline is self-inflicted. The problem is timing: management says those actions will keep weighing on reported sales into fiscal 2028.",
      "The second half looks thin. Nike earned $0.85 in the first half, so its $1.15–1.35 adjusted guide leaves only around $0.30–0.50 for the next six months. At $31.75 the shares trade at about 25× the middle of that range, which isn't cheap for falling sales. The dividend also needs watching: about $2.4B a year is more than Nike is set to earn this year. It has $7.1B in cash and short-term investments, so there's no immediate squeeze, but earnings need to recover to support it.",
      "There are real positives: gross margin rose despite the sales drop, costs fell 9%, inventory is lower and Performance Sports held steady. The long-term plan targets $3.00–3.50 of adjusted EPS by FY2031. HOLD, with conviction cut from Medium to Low. We'd want to see sales declines shrink, especially in China, before adding.",
    ],
    catalysts: [
      { event: "China marketplace reset", timing: "From Jan 2027", impact: "Mixed", detail: "More of the digital and store clean-up is still to come: painful now, meant to help full-price sales later." },
      { event: "Q3 FY27 results", timing: "Mar 2027 (est.)", impact: "Mixed", detail: "Look for a smaller sales decline than Q2's 11%." },
      { event: "'Pace' cost programme", timing: "FY27–FY31", impact: "Positive", detail: "~$2.5B of yearly savings targeted, for ~$1.3B of charges. Most of the benefit comes in FY29–FY30." },
    ],
    risks: [
      { risk: "China keeps shrinking", scenario: "The reset fails to win back shoppers as local brands gain share.", warningSign: "Greater China down more than 20% again next quarter.", severity: "High" },
      { risk: "Longer turnaround", scenario: "Sportswear and Jordan cuts drag on through FY28 without new hits to replace them.", warningSign: "Full-year guidance cut, or Performance Sports turning negative.", severity: "High" },
      { risk: "Dividend pressure", scenario: "Earnings stay below the dividend and cash keeps falling.", warningSign: "Cash and short-term investments well below $7B.", severity: "Medium" },
      { risk: "Tariffs & costs", scenario: "Tariffs add pressure in North America late in the fiscal year.", warningSign: "Gross margin falling year on year.", severity: "Medium" },
    ],
    financials: {
      period: "Q2 FY2027 (quarter ended 30 Nov 2026), reported 17 Dec 2026",
      summary: "Sales fell in every region and net income dropped 31%, partly because of a higher tax rate linked to China. Margins and inventory were the bright spots.",
      metrics: [
        { label: "Revenue", value: "$11.02B", yoy: "−11%", note: "Same in constant currency" },
        { label: "Gross margin", value: "40.8%", yoy: "+20 bp", note: "" },
        { label: "SG&A", value: "$3.68B", yoy: "−9%", note: "" },
        { label: "Net income", value: "$543M", yoy: "−31%", note: "EPS $0.37; tax rate 31.5% vs 20.7%" },
        { label: "North America", value: "$5.21B", yoy: "−8%", note: "" },
        { label: "EMEA", value: "$2.98B", yoy: "−12%", note: "" },
        { label: "Greater China", value: "$1.01B", yoy: "−29%", note: "−32% in constant currency" },
        { label: "Nike Direct", value: "$4.22B", yoy: "−9%", note: "Digital −13%, stores −4%" },
        { label: "Wholesale", value: "$6.59B", yoy: "−12%", note: "" },
        { label: "Converse", value: "$218M", yoy: "−27%", note: "" },
      ],
      guidance: "FY2027 (reaffirmed): revenue down high single digits, adjusted operating margin of about 6%, adjusted EPS $1.15–1.35 (excludes ~$0.15 of Pace restructuring costs).",
      balanceSheet: "About $7.1B of cash and short-term investments (down ~$1.3B in a year) and $7.47B of inventory (−3%). Paid ~$617M of dividends in the quarter.",
    },
    valuation: {
      summary: "About 25× the middle of this year's adjusted EPS guide, at a 52-week-low price. The market is still paying for a recovery that management itself places several years out.",
      metrics: [
        { label: "P/E (FY27 guide)", value: "~25×", context: "$31.75 ÷ $1.25 midpoint" },
        { label: "Dividend yield", value: "~5.2%", context: "$0.41 a quarter; not covered by FY27 EPS" },
      ],
      peers: ["Adidas", "Lululemon", "On Holding", "Deckers (Hoka)"],
    },
    dividend: "$0.41 a quarter (about 5.2% a year at $31.75). The ~$2.4B yearly cost is above this year's expected earnings, so cash is making up the difference.",
    bottomLine: "Margins are holding, but sales are falling faster and the fix will take into FY28. HOLD with low conviction; wait for declines to shrink before adding.",
    dataNotes: ["EPS guidance is on an adjusted basis; reported Q1 and Q2 EPS include some restructuring costs, so the second-half figure is approximate.", "Analyst targets were not compiled after the results."],
    extraSources: [
      { title: "Nike – Q2 FY27 results (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0000320187/000032018726000222/q2fy27exhibit991er.htm" },
      { title: "Motley Fool – Nike Q2 FY27 call transcript", url: "https://www.fool.com/earnings/call-transcripts/2026/12/18/nike-nke-q2-2027-earnings-call-transcript/" },
      { title: "Yahoo Finance – Nike falls as revenue slides (18 Dec)", url: "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-dec-18-220621306.html" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($31.75)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "47% / 41%", note: "Annualised; above its 1-year ~38%" },
        { label: "ATR (14-day)", value: "$1.28 (4.0%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "0.67", note: "Moves less than the market; its problems are its own" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$3.8 (±12%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−52.1%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim on a rebound", level: "$34–36.4", why: "The pre-results price ($34.01) up to the 50-day average ($36.41)." },
        { action: "Second trim", level: "~$41", why: "The 60-day high and 200-day average ($41.47)." },
        { action: "Exit trigger", level: "Close < ~$30.4", why: "One ATR below the $31.71 low. A clear new low would mean sellers are still in control." },
      ],
      notes: ["RSI is 34: weak, but not yet deeply oversold.", "Long-term dividend holders may prefer to judge this on sales and cash trends rather than price levels.", SIZING],
    },
  },

  BCRX: {
    headline: "Slips to $7.18 on heavy volume, but nothing has changed in the business",
    addNews: [
      { date: "20 Dec", text: "A filing showed the chief commercial officer sold 6,608 shares on 15 Dec at $7.15–7.19 (~$47,500), a small amount." },
      { date: "18 Dec", text: "Fell 3.6% to $7.18 on 6.3M shares, nearly double its average. No company news was found; a notice of a planned insider sale (Form 144) was filed that day." },
      { date: "16 Dec", text: "Reported positive but small early data (9 patients) for BCX17725 in Netherton syndrome." },
      { date: "4 Nov", text: "Q3 revenue rose 13% to $180.3M and 2026 guidance was raised to $715–730M." },
    ],
    keyPoints: [
      "Closed at $7.18 on 18 Dec, below its 20-, 50- and 200-day averages",
      "Profitable: Q3 net income $37.9M; 2026 revenue guide $715–730M",
      "About 3.2× EV/sales; the discount reflects the Pharvaris pill threat",
      "$6.95 is the support to watch; next big date is late February",
    ],
    extraWhy: "Update, 21 Dec: a quiet week for news and a soft one for the price. Friday's drop came on nearly double the usual volume, but we found no company announcement behind it, and the insider sale reported was tiny. The debate is the same as before: today's profits against tomorrow's competition. At $7.18 the company is worth about $1.85B, or roughly $2.3B including net debt and royalty obligations, about 3.2× this year's sales. That's a low price for a profitable rare-disease company, but it can stay low until investors see how ORLADEYO grows in 2027. The first answer comes with the 2027 guidance, probably in late February. We keep BUY with low conviction and would keep the position small.",
    bottomLine: "Cheap and profitable, but waiting for proof that ORLADEYO can hold off a stronger rival. BUY with low conviction; the late-February 2027 guidance is the next real test.",
    extraSources: [
      { title: "Investing.com – BioCryst commercial chief sells stock", url: "https://www.investing.com/news/insider-trading-news/biocryst-commercial-chief-sells-47503-in-company-stock-93CH-5097133" },
      { title: "6ix – BCRX close, volume and market cap (18 Dec)", url: "https://6ix.com/stock/bmv-bcrx/biocryst-pharmaceuticals-inc" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($7.18)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "38% / 39%", note: "Annualised; calm for a biotech" },
        { label: "ATR (14-day)", value: "$0.31 (4.3%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "0.62", note: "Driven mostly by its own news" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$0.8 (±11%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−35.9%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$7.9", why: "The 20-day high of $7.87." },
        { action: "Trim 1/3", level: "$8.8", why: "The 200-day average ($8.81) and 60-day high ($8.86) sit together." },
        { action: "Stop", level: "Close < ~$6.95", why: "The 60-day low, which is also 3× ATR below the 20-day high." },
        { action: "Last support", level: "$6.23", why: "The 52-week low. Below it, reassess the whole case." },
      ],
      notes: ["Gap risk: news from Pharvaris can move this stock overnight, as it did in September.", SIZING],
    },
  },

  SE: {
    headline: "Climbs back to its 50-day average as an analyst upgrade and a Singapore data centre help",
    addNews: [
      { date: "21 Dec", text: "Up about 2% to ~$76.30 during the day, just above its 50-day average." },
      { date: "18 Dec", text: "Rose 4.2% to $74.94, above its 11 Dec rebound close of $73.30." },
      { date: "14 Dec", text: "DBS was reported to have upgraded Sea to Buy with a $100 target, saying the risk-reward has improved." },
      { date: "10 Dec", text: "Singapore approved Sea's first self-built data centre: 40MW on Jurong Island, a commitment of more than $900M over ten years, opening in 2029." },
    ],
    keyPoints: [
      "Testing the 50-day average (~$75.7); a hold above it would be the first repair to the downtrend",
      "Still ~40% lower than a year ago and well below the 200-day (~$91.7)",
      "2026 targets reaffirmed: ~25% Shopee GMV growth, ~$1B Shopee EBITDA",
      "New $1B buyback; possible Monee listing in 1–3 years",
    ],
    extraWhy: "Update, 21 Dec: the chart is finally starting to match the business. Sea has climbed about 20% from its $62.39 low and is testing the 50-day average, the level we said it needed to clear. Sales grew 43% last quarter and the shares trade at about 2.4× sales and 26–28× trailing earnings, which looks reasonable for that growth. The main new question is spending. The data centre and the wider Sea Cloud plan are long-term bets that will cost money well before they earn any, on top of the price war with TikTok Shop and rising bad loans at Monee. We keep BUY with medium conviction and still prefer averaging in: the longer trend is down until the price gets back above the 200-day average.",
    extraRisks: [
      { risk: "Sea Cloud spending", scenario: "Data-centre and AI investment grows faster than profits, with no payback before 2029.", warningSign: "Capital-spending guidance rising sharply in the March results.", severity: "Medium" },
    ],
    analystView: "Consensus is Buy, with an average target around $128 (29 analysts, Tickeron). Recent: DBS Buy $100, Goldman Sachs Buy $99 (30 Nov). Zacks dissents with a Strong Sell rank based on estimate cuts.",
    bottomLine: "Fast growth at a much lower price, with early signs of a turn. BUY with medium conviction, added in stages, with credit quality and cloud spending as the things to watch.",
    extraSources: [
      { title: "Tickeron – Sea up 9% in 30 days (19 Dec)", url: "https://tickeron.com/blogs/sea-limited-se-up-9-2-in-30-days-yet-still-roughly-43-below-its-2026-starting-point-68966/" },
      { title: "Perplexity Finance – SE: DBS upgrade, data centre", url: "https://www.perplexity.ai/finance/SE" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($74.94); ~$76.30 intraday 21 Dec",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "47% / 46%", note: "Annualised; just below its 1-year ~51%" },
        { label: "ATR (14-day)", value: "$3.41 (4.6%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.17", note: "Slightly more volatile than the market" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$10 (±13%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−56.2%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$90–92", why: "The 200-day average ($91.69), where a recovery is likely to meet sellers." },
        { action: "Trim 1/3", level: "$99–101", why: "The Goldman ($99) and DBS ($100) targets, plus the 60-day high ($100.72)." },
        { action: "Trailing stop on the rest", level: "~$65", why: "3× ATR below the 20-day high of $75.61." },
        { action: "Exit trigger", level: "Close < $62.4", why: "The 52-week low. A break would cancel the recovery." },
      ],
      notes: ["Q4 results (around March 2027) are the next big scheduled event.", SIZING, INTRADAY],
    },
  },

  HQ: {
    headline: "Back to about $10 with the quantum rally, still with no revenue and thin trading",
    addNews: [
      { date: "21 Dec", text: "Little changed at ~$10.10 in early trading, with no company news." },
      { date: "18 Dec", text: "Rose 1.7% to $10.10. It lagged the group: IonQ gained 11% and Rigetti 17% that day." },
    ],
    keyPoints: [
      "Pre-revenue; $102.8M cash against ~$10M of operating costs a quarter",
      "~$550M market value, more than 5× its cash",
      "Lagged IonQ and Rigetti in Friday's sector rally",
      "The Entropica deal is still a non-binding letter of intent",
    ],
    extraWhy: "Update, 21 Dec: Horizon has recovered from $9.10 to about $10, but it didn't join in when the bigger quantum stocks jumped on Friday. That suggests investors prefer names with real sales, such as IonQ. Nothing company-specific has happened since the 9 December Carbon preview. At ~$550M, buyers are paying more than five times the cash balance for software that hasn't earned any revenue yet. The next real event is whether the ~$27M all-share Entropica deal is signed: it would add error-correction skills, but also new shares. HOLD with low conviction. A first paying customer would change our view; another sector rally wouldn't.",
    analystView: "MarketBeat: consensus Buy, average target about $20 (Needham $19, Craig-Hallum $21). Weiss Ratings: Sell. Only a couple of firms cover it, so treat the average with care.",
    bottomLine: "A funded but unproven bet on quantum software. HOLD with low conviction, keep it very small and use limit orders.",
    extraSources: [
      { title: "Tickeron – HQ little changed, no news (21 Dec)", url: "https://tickeron.com/blogs/why-is-horizon-quantum-holdings-hq-stock-down-0-20-today-71338/" },
      { title: "PitchBook – HQ market value (18 Dec)", url: "https://pitchbook.com/profiles/company/233884-36" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($10.10)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "116% / 113%", note: "Annualised; extreme" },
        { label: "ATR (14-day)", value: "$1.42 (14.1%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "3.51", note: "Swings far more than the market; under a year of data" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$3.3 (±32%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown", value: "−79.5%", note: "Since the start of its price history (190 trading days)" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$11.8", why: "The 50-day average ($11.80)." },
        { action: "Trim 1/3", level: "$13.5", why: "The 20-day high ($13.51)." },
        { action: "Trailing stop on the rest", level: "~$9.2", why: "3× ATR below the 20-day high. It's less than one normal day's range away, so it could be hit easily." },
        { action: "Exit trigger", level: "Close < $7.0", why: "The 52-week low." },
      ],
      notes: ["Use limit orders: only ~290k shares trade on an average day, so market orders can fill badly.", SIZING],
    },
  },

  LAES: {
    headline: "A $150M share sale at $3 explains the crash: more cash, but many more shares",
    addNews: [
      { date: "21 Dec", text: "Down about 5% to ~$3.08 during the day." },
      { date: "18 Dec", text: "Rebounded 12% to $3.26. The CEO's letter repeated the $45–55M revenue guide for 2027 and estimated cash at about $580M." },
      { date: "17 Dec", text: "Said it will move its US subsidiary to Dallas, Texas, to support a 'Made in USA' chip strategy." },
      { date: "16 Dec", text: "Announced a $150M sale of 50M shares (or equivalents) at $3.00, which sent the stock down 25%. It also agreed to cut the exercise price on 53.3M older warrants to $5.60 from $9.25." },
    ],
    keyPoints: [
      "50M new shares is ~22% on top of the 223M outstanding at 30 June",
      "Company estimates ~$580M cash after the sale",
      "2027 revenue guide $45–55M; pipeline above $200M through 2029 (not firm orders)",
      "$3.00, the share-sale price, is the line to watch",
    ],
    extraWhy: "Update, 21 Dec: our 17 December note first said there was no clear reason for the 25% fall. There was: SEALSQ announced a $150M share sale at $3.00 (that entry is now corrected). It raises cash to an estimated $580M, so running out of money isn't the worry. Dilution is. The sale adds up to 50M shares, and the cheaper $5.60 warrants could add 53M more if the price climbs that far, which may cap rallies. Cash works out at roughly $2 a share using June's count plus the new shares; the true figure may be lower if more were issued since. So at ~$3.10 you're paying about $1 a share for a business guiding to ~$50M of 2027 sales. That's not absurd, but the company keeps selling shares after rallies and says it wants the money for acquisitions. HOLD with low conviction.",
    risks: [
      { risk: "Repeated dilution", scenario: "SEALSQ sells more shares after each rally to fund acquisitions.", warningSign: "A new offering within months, or new shares issued for QuintessenceLabs.", severity: "High" },
      { risk: "Slow post-quantum adoption", scenario: "Customers delay switching to post-quantum chips.", warningSign: "Few design wins turning into volume orders.", severity: "High" },
      { risk: "Extreme price swings", scenario: "The stock rose ~170% in a month and fell 25% in a day; either can repeat.", warningSign: "A close below the $3.00 share-sale price.", severity: "High" },
      { risk: "Guidance credibility", scenario: "Revenue lands at the low end again, as in 2026.", warningSign: "2027 guide narrowed downward.", severity: "Medium" },
      { risk: "Related-party complexity", scenario: "Deals with parent WISeKey and sister companies blur value.", warningSign: "More cash committed to related entities.", severity: "Medium" },
    ],
    analystView: "Split. Cantor Fitzgerald is positive, while quant-style ratings are negative: Wall Street Zen cut it to Strong Sell and Weiss rates it Sell (D−). A Fugazi Research short report also raised funding concerns.",
    bottomLine: "Plenty of cash and real 2027 growth plans, but shareholders keep getting diluted. HOLD with low conviction, small size only.",
    extraSources: [
      { title: "SEALSQ – News releases ($150M offering, 16 Dec)", url: "https://www.sealsq.com/investors/news-releases" },
      { title: "Stock Observer – Offering and warrant terms", url: "https://www.thestockobserver.com/2026/12/18/sealsq-nasdaq-laes-ties-a-lower-warrant-strike-to-its-new-share-sale.html" },
      { title: "SEALSQ – CEO letter to shareholders (18 Dec)", url: "https://www.sealsq.com/investors/news-releases/sealsq-issues-ceo-letter-to-shareholders-2" },
      { title: "Defense World – LAES ratings (20 Dec)", url: "https://www.defenseworld.net/2026/12/20/sealsq-nasdaqlaes-shares-down-5-2-should-you-sell.html" },
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($3.26); ~$3.08 intraday 21 Dec",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "253% / 168%", note: "Annualised; the most volatile name in this update" },
        { label: "ATR (14-day)", value: "$0.55 (16.9%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "2.58", note: "Company news matters more than the market" },
        IV_NA,
        { label: "Expected 1-month move", value: "±$1.6 (±48%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−81.4%", note: "Peak-to-trough over the past year" },
      ],
      levels: [
        { action: "Trim 1/3", level: "$4.0", why: "Roughly where the shares traded just before the share sale was announced." },
        { action: "Trim 1/3", level: "$4.65", why: "The 20-day high." },
        { action: "Stop on the rest", level: "Close < $3.00", why: "The share-sale price, which is also 3× ATR below the 20-day high." },
        { action: "Exit trigger", level: "Close < ~$2.6", why: "The 20-day average ($2.64)." },
      ],
      notes: ["$3.00 is very close to today's price, so expect it to be tested.", "Daily moves of 10–25% are common, so size it as money you can afford to lose.", SIZING, INTRADAY],
    },
  },
};
