// Bagz v2.0.1 – pre-generated base analyses (no API calls).
// Researched 11 Dec 2026 from company releases and financial press (latest quarter: Q3 CY2026).
// Price, trend and entry zones are NOT stored here: the Worker computes them live from
// free daily price data, so they stay current without any AI cost.

export const SEED_DATE = "2026-12-11T05:30:00.000Z"; // 11 Dec 2026, 1:30 PM SGT
export const SEED_AUTHOR = "Bagz research desk (pre-generated)";

export const SEED = {
  RBLX: {
    company: "Roblox Corporation", sector: "Communication Services · Gaming platforms",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Runs Roblox, a user-generated 3D gaming and social platform funded by virtual-currency (Robux) sales.",
    headline: "Revenue still growing, but bookings and users are cooling off a monster 2025",
    whyThisCall: [
      "Q3 2026 looked fine on the surface: revenue rose 16% to $1.572B and bookings of $1.697B beat the top of guidance. But bookings, the cash users actually spend, fell 12% year on year, daily active users fell 9% to 138M and hours engaged fell 15%. Management blames tough comparisons with a viral 2025, and on a two-year view bookings are still up more than 50%. That's a real point, but it means the easy growth phase is over for now.",
      "The Q4 guide keeps the pressure on: bookings are expected to fall 10–15% and free cash flow to turn negative ($-190M to $-105M) as capex shifts from Q3 into Q4. The bright spots are AI-assisted game creation (game volume using AI up 50% quarter on quarter), strong international growth (India DAUs +37%) and $200M of buybacks in the quarter. HOLD: a quality platform, but we'd wait for bookings to stabilise before adding."
    ],
    keyPoints: [
      "Revenue +16% YoY to $1.572B; bookings −12% to $1.697B (beat guidance)",
      "DAUs 138M (−9% YoY, +12% QoQ); hours −15% YoY",
      "Q4 guide: bookings −10% to −15%, negative free cash flow",
      "Bought back 4.4M shares (~$200M); ~$2.4B authorisation left"
    ],
    catalysts: [
      { event: "Q4 2026 results", timing: "Early Feb 2027 (est.)", impact: "Mixed", detail: "Shows whether the holiday-week bookings land inside the wide guidance range." },
      { event: "Big game launches (incl. GTA)", timing: "2026–27", impact: "Negative", detail: "Management flagged GTA's impact on engagement as uncertain." },
      { event: "AI creation tools & 18+ push", timing: "Ongoing", impact: "Positive", detail: "More content and older users could lift spend per user." }
    ],
    risks: [
      { risk: "Engagement fade", scenario: "Hit games cool and DAUs keep falling year on year into 2027, dragging bookings.", warningSign: "Q4 DAUs fall more than the usual seasonal drop.", severity: "High" },
      { risk: "Child-safety regulation", scenario: "New age-verification or safety rules raise costs or limit younger users.", warningSign: "New lawsuits, app-store or government actions on child safety.", severity: "Medium" },
      { risk: "Cash burn in Q4", scenario: "Heavy capex plus weaker bookings keep free cash flow negative for longer than one quarter.", warningSign: "FY2027 capex guide above 2026 levels.", severity: "Medium" },
      { risk: "Monetisation stalls", scenario: "Fewer monthly payers (30M, −16%) offsets higher spend per payer.", warningSign: "Bookings per DAU keeps falling.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 29 Oct 2026",
      summary: "Revenue grew double digits and the net loss narrowed, but bookings, users and hours all fell against a very strong 2025. Nine-month free cash flow is still healthy at $1.25B.",
      metrics: [
        { label: "Revenue", value: "$1.572B", yoy: "+16%", note: "" },
        { label: "Bookings", value: "$1.697B", yoy: "−12%", note: "Beat high end of guidance" },
        { label: "Net loss", value: "$230M", yoy: "narrowed from $258M", note: "$(0.32) per share" },
        { label: "Adjusted EBITDA", value: "$138M", yoy: "n/a", note: "" },
        { label: "Average DAUs", value: "138M", yoy: "−9%", note: "+12% QoQ" },
        { label: "Operating cash flow", value: "$395M", yoy: "down from $546M", note: "" },
        { label: "9M free cash flow", value: "$1.254B", yoy: "up from $1.046B", note: "" }
      ],
      guidance: "Q4 2026: revenue $1.47–1.58B (+4% to +12%), bookings $1.89–2.00B (−10% to −15%), operating cash flow $190–275M, free cash flow $(190)–(105)M.",
      balanceSheet: "Bought back ~$200M of stock in Q3 with ~$2.4B authorisation remaining. Q4 free cash flow is guided negative because capex shifted from Q3."
    },
    valuation: { summary: "Still loss-making on a GAAP basis, so the stock trades on bookings and cash-flow multiples. With bookings guided down in Q4, the valuation leans on a 2027 re-acceleration that isn't proven yet.", metrics: [], peers: ["Take-Two", "Unity", "Electronic Arts"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Roblox is still a growing, cash-generative platform, but bookings and users are shrinking year on year and Q4 guidance is soft. HOLD until bookings stop falling.",
    dataNotes: ["Analyst consensus and valuation multiples not included (no verified source at time of writing)."],
    sources: [
      { title: "Roblox Q3 2026 shareholder letter (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001315098/000162828026068235/ex991-q32026earningsshar.htm" },
      { title: "Quartr – Roblox Q3 2026 summary", url: "https://quartr.com/events/roblox-corporation-rblx-q3-2026_ozGBemPh" },
      { title: "Securities.io – Roblox Q3 revenue +16%", url: "https://www.securities.io/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion/" },
      { title: "GamesBeat – Roblox Q3", url: "https://gamesbeat.com/roblox-grows-revenues-in-q3-by-16-but-stock-falls-in-after-hours-trading/" }
    ]
  },

  KOPN: {
    company: "Kopin Corporation", sector: "Technology · Microdisplays & defence optics",
    call: "HOLD", conviction: "Low",
    oneLiner: "Makes microdisplays and optics for defence systems, AR headsets and thermal sights.",
    headline: "Revenue jumped 52%, but it came from funded R&D, not product sales",
    whyThisCall: [
      "Kopin's Q3 2026 revenue rose 52% to $18.2M and beat estimates, and the operating loss shrank to $0.5M. The catch is the mix: product revenue actually fell to $8.8M from $10.7M a year ago. The growth came from $5.4M of Fabric.AI development revenue and $3.1M of US government color-MicroLED grant income. Funded programs are good news because they can turn into future production orders, but they are not yet recurring product sales.",
      "Management says roughly half of expected 2027 revenue is already in the order book and is aiming for GAAP profitability in Q4. Drone-related defence demand is a real opportunity, though timing on those orders has slipped. HOLD: a credible small-cap defence-display turnaround, but product revenue needs to grow before this is a BUY."
    ],
    keyPoints: [
      "Revenue $18.2M (+52% YoY, +43% QoQ), beat consensus",
      "Product revenue fell to $8.8M from $10.7M",
      "Operating loss narrowed to $0.5M; operating cash flow positive",
      "Management targets GAAP profit in Q4 2026"
    ],
    catalysts: [
      { event: "Q4 2026 results", timing: "Early 2027", impact: "Mixed", detail: "Shows whether Kopin hits its first GAAP-profitable quarter." },
      { event: "Drone Dominance & defence orders", timing: "Q4 2026 – 2027", impact: "Positive", detail: "New orders would grow product revenue rather than R&D income." },
      { event: "Color MicroLED line", timing: "Mid-2027", impact: "Positive", detail: "Government-funded line targeted for production by mid-2027." }
    ],
    risks: [
      { risk: "Low-quality growth", scenario: "R&D and grant income fade before product revenue picks up.", warningSign: "Product revenue stays flat or falls again in Q4.", severity: "High" },
      { risk: "Order timing", scenario: "Defence and drone orders keep slipping to later quarters.", warningSign: "Management pushes order timing out again.", severity: "Medium" },
      { risk: "Margin normalisation", scenario: "Q3's 27% product margin falls back to the low 20s, as management itself expects.", warningSign: "Product gross margin under 20%.", severity: "Medium" },
      { risk: "Small-cap volatility", scenario: "Low share price and liquidity make big swings likely.", warningSign: "Equity raise or sharp drop on volume.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 26 Sep 2026), reported 10 Nov 2026",
      summary: "Total revenue surged on funded development and grants, while product revenue declined. The net loss of $3.4M included about $2.7M of mostly non-cash investment losses.",
      metrics: [
        { label: "Total revenue", value: "$18.2M", yoy: "+52%", note: "Beat ~$16M consensus" },
        { label: "Product revenue", value: "$8.8M", yoy: "down from $10.7M", note: "+15% QoQ" },
        { label: "R&D revenue (Fabric.AI)", value: "$5.4M", yoy: "n/a", note: "$9M received of up to $15M" },
        { label: "Grant revenue (MicroLED)", value: "$3.1M", yoy: "new", note: "" },
        { label: "Operating loss", value: "$0.51M", yoy: "vs $4.53M profit", note: "Improved from $3.5M loss in Q2" },
        { label: "Net loss", value: "$3.42M", yoy: "vs $4.08M profit", note: "$(0.02) per share" }
      ],
      guidance: "Full-year guidance unchanged; management expects GAAP profitability in Q4 2026 and says about 50% of 2027 revenue is already booked.",
      balanceSheet: "Operating cash flow was positive in Q3. Management says cash covers needs through end-2027, with $1–1.5M of capex remaining for 2026."
    },
    valuation: { summary: "A small cap where the valuation depends on defence and MicroLED programs becoming production revenue. Treat it as a speculative turnaround, not a value stock.", metrics: [], peers: ["eMagin (now Samsung)", "Vuzix", "Elbit Systems (optics)"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "The headline growth is real but borrowed from funded development. HOLD, and look for product revenue growth plus a first GAAP profit before buying.",
    dataNotes: ["Kopin's Q3 figures are preliminary unaudited results as reported."],
    sources: [
      { title: "Kopin Q3 2026 results (Business Wire via Finviz)", url: "https://finviz.com/news/420571/kopin-corporation-reports-third-quarter-2026-financial-results" },
      { title: "Earnings Whispers – Kopin revenue beat analysis", url: "https://finviz.com/news/420753/kopins-revenue-beat-rests-on-development-dollars-as-product-sales-slip-and-drone-timing-moves-out" },
      { title: "Quartr – Kopin Q3 2026 summary", url: "https://quartr.com/events/kopin-corporation-kopn-q3-2026_3e8rCZVG" },
      { title: "Kopin Q3 2026 call transcript (Motley Fool via Webull)", url: "https://www.webull.com/news/15903049767120896" }
    ]
  },

  VKTX: {
    company: "Viking Therapeutics, Inc.", sector: "Healthcare · Biotech (obesity)",
    call: "BUY", conviction: "Low",
    oneLiner: "Clinical-stage biotech developing VK2735, an injectable and oral GLP-1/GIP obesity drug.",
    headline: "Well-funded obesity contender, but the big Phase 3 answer is a 2027 story",
    whyThisCall: [
      "Viking has no revenue and no approved product, so this is purely a bet on VK2735. The evidence keeps building: the Phase 2 VENTURE data was published in a peer-reviewed journal, new ObesityWeek analyses showed 74% of injected patients dropped at least one BMI class in 13 weeks, and the maintenance study showed patients kept 83–97% of their weight loss on every-other-week shots and 82–90% on monthly shots. Both an injectable (VANQUISH) and an oral (SUNRISE) Phase 3 program are now running.",
      "The balance sheet is strong after a September raise: $960M of cash and investments. The Q3 net loss widened to $183M as trials scale, and the VANQUISH results are expected in 2027. BUY with low conviction: only for investors who accept binary biotech risk. The potential reward is large in a market management sizes at $150B by 2035, but Lilly and Novo already dominate it."
    ],
    keyPoints: [
      "4 Phase 3 trials underway (2 injectable VANQUISH, 2 oral SUNRISE)",
      "Maintenance data: 83–97% of weight loss kept with every-other-week shots",
      "$960M cash and investments at 30 Sep 2026",
      "Q3 net loss $183.2M ($1.55/share), up from $90.8M"
    ],
    catalysts: [
      { event: "VANQUISH extension studies start", timing: "Q1 2027", impact: "Positive", detail: "Long-term safety and efficacy data that could support labelling." },
      { event: "VK3019 (amylin) multiple-dose study", timing: "Q1 2027", impact: "Positive", detail: "A next-generation pipeline option beyond VK2735." },
      { event: "VANQUISH Phase 3 completion", timing: "2027", impact: "Mixed", detail: "The key binary event for the stock." }
    ],
    risks: [
      { risk: "Phase 3 disappointment", scenario: "Weight loss or tolerability in VANQUISH falls short of Phase 2 or of competitors.", warningSign: "High discontinuation rates or safety signals in updates.", severity: "High" },
      { risk: "Crowded market", scenario: "Lilly, Novo and others lock in prescribers and payers before VK2735 can launch.", warningSign: "Price cuts or new oral approvals from big pharma.", severity: "High" },
      { risk: "Cash burn and dilution", scenario: "Running four Phase 3 trials drains cash, forcing more share or convertible issuance.", warningSign: "Quarterly burn rising well above $180M.", severity: "Medium" },
      { risk: "No partner", scenario: "Launching alone is expensive; a weak partnership deal would disappoint.", warningSign: "No partner announced by late 2027.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 28 Oct 2026",
      summary: "No revenue, as expected for a clinical-stage biotech. Losses widened as Phase 3 programs scaled, but a September equity and convertible raise lifted cash to $960M.",
      metrics: [
        { label: "Revenue", value: "$0", yoy: "n/a", note: "Clinical-stage" },
        { label: "Net loss", value: "$183.2M", yoy: "up from $90.8M", note: "$(1.55) per share; consensus was $(1.00)" },
        { label: "9M net loss", value: "$469.5M", yoy: "up from $202.0M", note: "" },
        { label: "Cash & investments", value: "$960M", yoy: "n/a", note: "After ~$550M net raise" }
      ],
      guidance: "No financial guidance. Both VANQUISH Phase 3 studies are expected to complete in 2027.",
      balanceSheet: "$960M of cash and short-term investments, including proceeds from common stock and convertible senior notes issued in September 2026."
    },
    valuation: { summary: "Valued entirely on VK2735's chances. The stock tends to move sharply on data releases, and one third-party tracker estimates an average move of around 9% per catalyst.", metrics: [], peers: ["Eli Lilly", "Novo Nordisk", "Structure Therapeutics", "Metsera"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "A well-funded, credible obesity challenger with strong maintenance data. The high risk only suits a small speculative position. BUY with low conviction ahead of the 2027 Phase 3 readouts.",
    dataNotes: ["Market-size figures are company projections from its December 2026 corporate presentation."],
    sources: [
      { title: "Viking Q3 2026 results (PR Newswire via Finviz)", url: "https://finviz.com/news/410487/viking-therapeutics-reports-third-quarter-2026-financial-results-and-provides-corporate-update" },
      { title: "RTTNews – Viking wider Q3 loss", url: "https://www.rttnews.com/3704901/viking-therapeutics-reports-wider-q3-loss-as-vk2735-phase-3-programs-advance.aspx" },
      { title: "Viking ObesityWeek 2026 data (Morningstar/PRN)", url: "https://www.morningstar.com/news/pr-newswire/20261115la98030/" },
      { title: "Quartr – Viking corporate presentation, Dec 2026", url: "https://quartr.com/events/viking-therapeutics-inc-vktx-corporate-presentation_on2AFWxG" }
    ]
  },

  PATH: {
    company: "UiPath, Inc.", sector: "Technology · Enterprise automation software",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Sells software that automates business processes using robots, AI agents and orchestration tools.",
    headline: "Profitable and nearing $2B ARR, but growth is about to slow sharply",
    whyThisCall: [
      "UiPath's fiscal Q3 2027 was solid: revenue rose 12% to $461M, ARR rose 12% to $1.998B, both ahead of guidance, and GAAP operating margin jumped to 17% from 3%. This was its fifth straight GAAP-profitable quarter. Customers paying more than $1M a year grew 18%, and AI featured in 17 of its 20 largest deals.",
      "The problem is the outlook. Q4 revenue guidance of $502–507M implies growth of only about 5%, the ARR target was cut by $20M, and management cited a stronger dollar plus longer sales cycles for big AI transformation deals. Net retention slipped to 108% from 109%. HOLD: the margin story is improving, but we want to see growth re-accelerate before buying."
    ],
    keyPoints: [
      "Revenue +12% to $461M; ARR +12% to $1.998B",
      "GAAP operating income $80M (17% margin, up from 3%)",
      "Q4 guide implies only ~5% revenue growth",
      "Net retention 108%; $1M+ customers +18%"
    ],
    catalysts: [
      { event: "Q4 FY27 results & FY28 guide", timing: "Mar 2027 (est.)", impact: "Mixed", detail: "Shows whether ARR crosses $2B and what growth looks like for next year." },
      { event: "Agentic AI products (Cartographer etc.)", timing: "Ongoing", impact: "Positive", detail: "New AI-orchestration products could lift deal sizes." }
    ],
    risks: [
      { risk: "Growth slowdown", scenario: "Longer sales cycles keep large deals stuck in the pipeline into 2027.", warningSign: "Net new ARR falls below $50M per quarter.", severity: "High" },
      { risk: "AI disruption", scenario: "AI agents from hyperscalers or other software vendors make traditional RPA less necessary.", warningSign: "Net retention falling toward 105%.", severity: "Medium" },
      { risk: "FX headwind", scenario: "A strong dollar cuts reported revenue and ARR.", warningSign: "Further FX cuts to guidance.", severity: "Low" }
    ],
    financials: {
      period: "Q3 FY2027 (quarter ended 31 Oct 2026), reported 3 Dec 2026",
      summary: "Beat on revenue and ARR with sharply higher margins. The weaker Q4 outlook reflects currency effects and slower large-deal closings.",
      metrics: [
        { label: "Revenue", value: "$461M", yoy: "+12%", note: "" },
        { label: "ARR", value: "$1.998B", yoy: "+12%", note: "Net new ARR $60M" },
        { label: "GAAP operating income", value: "$80M", yoy: "17% margin vs 3%", note: "" },
        { label: "Non-GAAP operating income", value: "$133M", yoy: "n/a", note: "" },
        { label: "Gross margin (GAAP)", value: "83%", yoy: "n/a", note: "Non-GAAP 84%" },
        { label: "Net retention", value: "108%", yoy: "−1 pt QoQ", note: "" }
      ],
      guidance: "Q4 FY27: revenue $502–507M, ARR $2.045–2.050B at 31 Jan 2027, non-GAAP operating income ~$155M. Includes an extra $13M FX headwind to revenue versus prior guidance.",
      balanceSheet: "Not detailed in this edition. The company has been GAAP-profitable for five straight quarters."
    },
    valuation: { summary: "A slowing grower that is now properly profitable. The re-rating case needs evidence that AI agents drive a second growth leg.", metrics: [], peers: ["ServiceNow", "Microsoft Power Automate", "Appian", "Pegasystems"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Execution and margins are strong, but next quarter's growth of about 5% is a clear slowdown. HOLD until large AI deals start closing faster.",
    dataNotes: [],
    sources: [
      { title: "UiPath Q3 FY2027 results (Barchart via Webull)", url: "https://www.webull.com/news/16031749657273344" },
      { title: "TNW – UiPath expects to pass $2B ARR", url: "https://thenextweb.com/news/uipath-q3-fy27-arr-2-billion-results" },
      { title: "MarketBeat – UiPath Q3 call highlights", url: "https://www.marketbeat.com/instant-alerts/transcript-uipath-q3-earnings-call-highlights-2026-12-03/" },
      { title: "Finsee – UiPath Q3 FY27 review", url: "https://finsee.ai/earnings/path/2027/q3/en/" }
    ]
  },

  NKE: {
    company: "NIKE, Inc.", sector: "Consumer Discretionary · Athletic footwear & apparel",
    call: "HOLD", conviction: "Medium",
    oneLiner: "World's largest athletic footwear and apparel brand, including Jordan and Converse.",
    headline: "Margins are healing, but sales are still shrinking. Next test: 17 Dec",
    whyThisCall: [
      "Nike's fiscal Q1 2027 (to 31 Aug 2026) showed a turnaround still in progress. Revenue fell 4% to $11.2B, Nike Direct fell 8% with digital down 13%, and Converse dropped 28%. On the positive side, gross margin expanded 60 basis points to 42.8%, operating costs fell 3%, North America grew, and the 'Sport Offense' focus on performance running and sport is showing traction.",
      "Management admits Sportswear, Jordan and Greater China need more work, and it launched 'Pace', a new operating model to scale what's working. Q2 results arrive on 17 December 2026, which is the next real checkpoint. HOLD: improving quality of earnings, but we want to see revenue turn positive before calling the bottom."
    ],
    keyPoints: [
      "Q1 FY27 revenue $11.2B (−4% reported, −5% currency-neutral)",
      "Gross margin +60 bp to 42.8%",
      "Nike Direct −8%, digital −13%; Converse −28%",
      "Q2 FY27 results due 17 Dec 2026"
    ],
    catalysts: [
      { event: "Q2 FY27 results", timing: "17 Dec 2026", impact: "Mixed", detail: "Holiday-quarter read on China, Direct and margins." },
      { event: "'Pace' operating model rollout", timing: "FY27", impact: "Positive", detail: "Aims to scale the Sport Offense across categories." }
    ],
    risks: [
      { risk: "China weakness", scenario: "Greater China keeps declining as local brands gain share.", warningSign: "China revenue down double digits again.", severity: "High" },
      { risk: "Direct/digital slump", scenario: "Digital keeps shrinking faster than wholesale grows.", warningSign: "Nike Digital down more than 10% again.", severity: "Medium" },
      { risk: "Tariffs & costs", scenario: "Trade costs reverse the gross margin recovery.", warningSign: "Gross margin guide cut.", severity: "Medium" },
      { risk: "Brand heat", scenario: "Competitors such as On and Hoka keep taking running share.", warningSign: "Running category growth slows.", severity: "Medium" }
    ],
    financials: {
      period: "Q1 FY2027 (quarter ended 31 Aug 2026), reported 1 Oct 2026",
      summary: "Sales declined but profitability held up better thanks to margin gains and cost cuts. Inventory was lower at $7.8B.",
      metrics: [
        { label: "Revenue", value: "$11.2B", yoy: "−4%", note: "−5% currency-neutral" },
        { label: "Gross margin", value: "42.8%", yoy: "+60 bp", note: "" },
        { label: "SG&A", value: "$3.9B", yoy: "−3%", note: "" },
        { label: "Net income", value: "$0.7B", yoy: "−2%", note: "EPS $0.48" },
        { label: "Nike Direct", value: "$4.1B", yoy: "−8%", note: "Digital −13%" },
        { label: "Wholesale", value: "$6.8B", yoy: "−1%", note: "" },
        { label: "Converse", value: "$263M", yoy: "−28%", note: "" }
      ],
      guidance: "See the Q2 FY27 release on 17 Dec 2026 for updated outlook.",
      balanceSheet: "Inventories of $7.8B at 31 Aug 2026, down year on year. Nike has a long record of dividend increases (24 straight years as of late 2025)."
    },
    valuation: { summary: "Priced as a recovery story. Upside depends on revenue returning to growth in FY28 while margins keep rebuilding.", metrics: [], peers: ["Adidas", "Lululemon", "On Holding", "Deckers (Hoka)"] },
    analystView: "Not compiled for this edition.",
    dividend: "Pays a quarterly dividend and has raised it for 24 consecutive years (as of Nov 2025).",
    bottomLine: "Better margins, still-shrinking sales. HOLD into the 17 Dec results and reassess if revenue growth turns positive.",
    dataNotes: ["Q2 FY27 results will be released 17 Dec 2026 and may change this view."],
    sources: [
      { title: "Nike – FY27 Q1 results", url: "https://about.nike.com/newsroom/releases/nike-inc-reports-fiscal-2027-first-quarter-results" },
      { title: "Nike – FY27 Q1 results (UK)", url: "https://about.nike.com/en-GB/newsroom/releases/nike-inc-reports-fiscal-2027-first-quarter-results" },
      { title: "Nike announces Q2 FY27 earnings date", url: "https://finviz.com/news/425890/nike-inc-announces-second-quarter-fiscal-2027-earnings-and-conference-call" }
    ]
  },

  CAT: {
    company: "Caterpillar Inc.", sector: "Industrials · Machinery, engines & turbines",
    call: "BUY", conviction: "Medium",
    oneLiner: "World's largest maker of construction and mining machinery, engines and gas turbines.",
    headline: "Record backlog and data-centre power demand drive a 17% sales jump",
    whyThisCall: [
      "Caterpillar's Q3 2026 was strong: sales and revenues rose 17% to $20.7B, operating margin expanded to 20.4% from 17.3%, and adjusted EPS jumped to $7.20 from $4.95. Growth came from all three main segments, led by Power & Energy (+18%), where large engines and turbines for data centres are in heavy demand. Management highlighted strong order rates and a record backlog.",
      "The stock still fell after results, as investors worried about capacity constraints and very low free cash flow in the quarter. Caterpillar returned $2.0B through buybacks and dividends in Q3. BUY with medium conviction: the AI-power theme gives CAT a multi-year growth driver on top of its cyclical machine business, but the valuation is no longer cheap and the business is cyclical."
    ],
    keyPoints: [
      "Sales +17% to $20.7B; adjusted EPS $7.20 (vs $4.95)",
      "Operating margin 20.4% (vs 17.3%)",
      "Record backlog, led by data-centre power demand",
      "$2.0B returned via buybacks and dividends in Q3"
    ],
    catalysts: [
      { event: "Q4 2026 results & 2027 outlook", timing: "Late Jan 2027 (est.)", impact: "Mixed", detail: "The 2027 outlook and capacity plans are key." },
      { event: "Power-generation capacity expansion", timing: "2026–28", impact: "Positive", detail: "More turbine and engine capacity unlocks backlog." }
    ],
    risks: [
      { risk: "Cyclical downturn", scenario: "Construction and mining demand weakens as rates or commodities fall.", warningSign: "Dealer inventory build or falling order rates.", severity: "Medium" },
      { risk: "Capacity bottlenecks", scenario: "Can't ramp fast enough to convert the backlog, frustrating growth.", warningSign: "Backlog grows while sales stall.", severity: "Medium" },
      { risk: "Cash conversion", scenario: "Working-capital build keeps free cash flow weak despite profits.", warningSign: "Another quarter of near-zero free cash flow.", severity: "Medium" },
      { risk: "Valuation", scenario: "Expectations for the data-centre theme are already in the price.", warningSign: "Stock falls on in-line results.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 29 Oct 2026",
      summary: "Volume and pricing both added to growth, and margins expanded meaningfully. Free cash flow was weak in the quarter.",
      metrics: [
        { label: "Sales & revenues", value: "$20.68B", yoy: "+17%", note: "Volume +$2.2B, price +$663M" },
        { label: "Operating margin", value: "20.4%", yoy: "+3.1 pts", note: "Adjusted 20.6%" },
        { label: "EPS (GAAP)", value: "$7.13", yoy: "vs $4.88", note: "Adjusted $7.20 vs $4.95" },
        { label: "Power & Energy sales", value: "$8.78B", yoy: "+18%", note: "" },
        { label: "Construction Industries", value: "$7.98B", yoy: "+18%", note: "" },
        { label: "Resource Industries", value: "$4.62B", yoy: "+15%", note: "" }
      ],
      guidance: "Management described a 'strong year' outlook. Detailed 2027 guidance is expected with Q4 results.",
      balanceSheet: "Deployed $1.2B on buybacks and $0.7B on dividends in Q3. Third-party data shows the free cash flow margin near 0% in the quarter."
    },
    valuation: { summary: "Market cap was about $328B after Q3 results. That's a premium multiple for a cyclical, justified only if data-centre power keeps growing for years.", metrics: [{ label: "Market cap (post-Q3)", value: "~$328B", context: "StockStory, Oct 2026" }], peers: ["Deere", "Komatsu", "Cummins", "GE Vernova"] },
    analystView: "Not compiled for this edition.",
    dividend: "Pays a quarterly dividend (about $0.7B paid in Q3 2026).",
    bottomLine: "Caterpillar's growth engine has changed: data-centre power now sits alongside construction and mining. BUY with medium conviction, and buy on dips rather than chasing.",
    dataNotes: ["Market cap figure from a third-party source shortly after Q3 results; it moves with the share price."],
    sources: [
      { title: "Caterpillar – Q3 2026 results", url: "https://www.caterpillar.com/en/news/corporate-press-releases/h/3q26-results-caterpillar-inc.html" },
      { title: "Caterpillar Q3 2026 (Finviz)", url: "https://finviz.com/news/411167/caterpillar-reports-third-quarter-2026-results" },
      { title: "StockStory – CAT Q3 deep dive", url: "https://stockstory.org/us/stocks/nyse/cat/news/earnings-call/cat-q3-deep-dive-capacity-expansion-and-backlog-growth-shape-outlook-amid-market-caution" },
      { title: "StockStory – CAT beats but stock drops", url: "https://stockstory.org/us/stocks/nyse/cat/news/earnings/caterpillar-nysecat-exceeds-q3-2026-expectations-but-stock-drops" }
    ]
  },

  UNH: {
    company: "UnitedHealth Group Inc.", sector: "Healthcare · Managed care & health services",
    call: "BUY", conviction: "Medium",
    oneLiner: "Largest US health insurer (UnitedHealthcare) plus Optum's care, pharmacy and data businesses.",
    headline: "Turnaround on track: three guidance raises and costs coming under control",
    whyThisCall: [
      "After a painful 2024–25, UnitedHealth's recovery is showing up in the numbers. Q3 2026 adjusted EPS rose to $4.69 from $2.92, operating earnings reached $6.6B (from $4.3B), and the medical care ratio, the share of premiums paid out in claims, improved to 88.4% from 89.9%. The company raised its 2026 guidance for the third time this year, to at least $20.50 of adjusted EPS.",
      "Revenue dipped slightly to about $113B as the insurer deliberately shed less profitable members, and the quarter included $610M of favourable reserve development, so underlying gains are a bit smaller than the headline. Medical cost trends remain elevated, especially for seniors. BUY with medium conviction: pricing discipline is working and management reaffirmed 13–16% long-term EPS growth, though policy risk never goes away for this name."
    ],
    keyPoints: [
      "Adjusted EPS $4.69 (vs $2.92); operating earnings $6.6B",
      "Medical care ratio 88.4% (vs 89.9%)",
      "2026 adjusted EPS guide raised to ≥ $20.50 (third raise)",
      "$5B of buybacks through Q3"
    ],
    catalysts: [
      { event: "2027 guidance / investor update", timing: "Dec 2026 – Jan 2027", impact: "Positive", detail: "The first look at 2027 membership and margin assumptions." },
      { event: "Q4 2026 results", timing: "Mid-Jan 2027 (est.)", impact: "Mixed", detail: "Shows whether medical cost trends stay contained." },
      { event: "Medicare Advantage rate notice", timing: "Early 2027", impact: "Mixed", detail: "Government payment rates drive Medicare profitability." }
    ],
    risks: [
      { risk: "Medical cost spike", scenario: "Utilisation among seniors and complex patients rises faster than pricing.", warningSign: "Medical care ratio back above 89%.", severity: "High" },
      { risk: "Policy & regulation", scenario: "Medicare Advantage payment cuts, PBM reform or investigations hit Optum and UnitedHealthcare.", warningSign: "Adverse CMS rate notice or DOJ developments.", severity: "High" },
      { risk: "Low-quality beats", scenario: "Results lean on favourable reserve releases ($610M in Q3) that don't repeat.", warningSign: "Smaller reserve development next quarter.", severity: "Medium" },
      { risk: "Shrinking revenue", scenario: "Membership cuts go further than expected, limiting growth.", warningSign: "Revenue declines accelerate in 2027 guidance.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported Oct 2026",
      summary: "Profit rose sharply on better pricing and cost management while revenue slipped slightly. Debt is being reduced toward targets.",
      metrics: [
        { label: "Revenue", value: "$112.7B", yoy: "slightly lower", note: "UnitedHealthcare $86.3B" },
        { label: "Earnings from operations", value: "$6.6B", yoy: "up from $4.3B", note: "" },
        { label: "Adjusted EPS", value: "$4.69", yoy: "vs $2.92", note: "" },
        { label: "Medical care ratio", value: "88.4%", yoy: "−1.5 pts", note: "Incl. $610M favourable reserves" },
        { label: "Operating cost ratio", value: "12.8%", yoy: "vs 13.5%", note: "" },
        { label: "Debt-to-capital", value: "41.7%", yoy: "n/a", note: "Target ~40% by year-end" }
      ],
      guidance: "2026 adjusted EPS of at least $20.50 (raised from $19.50–20.00). Long-term EPS growth target of 13–16% reaffirmed.",
      balanceSheet: "$5B of share repurchases through Q3 2026. Debt-to-capital at 41.7%, expected to approach 40% by year-end."
    },
    valuation: { summary: "Still priced below its pre-2024 premium. If 2027 delivers EPS growth within the 13–16% target range, there is room for a re-rating.", metrics: [], peers: ["Elevance Health", "CVS Health (Aetna)", "Humana", "Cigna"] },
    analystView: "Morgan Stanley said the company 'remains on track' after Q3 (via Healthcare Dive). A full consensus wasn't compiled.",
    dividend: "Pays a quarterly dividend.",
    bottomLine: "The turnaround is real and guidance keeps going up. BUY with medium conviction, watching medical costs and Washington policy closely.",
    dataNotes: [],
    sources: [
      { title: "Healthcare Dive – UNH Q3 2026", url: "https://www.healthcaredive.com/news/unitedhealth-q3-2026-profits-soar-medicare-advantage-strategy/832827/" },
      { title: "Healthcare Finance News – UNH Q3", url: "https://www.healthcarefinancenews.com/news/unitedhealth-targets-growth-q3-profit-rises" },
      { title: "Pulse 2.0 – UNH raises 2026 outlook", url: "https://pulse2.com/unitedhealth-group-raises-2026-outlook-as-q3-operating-earnings-rise-to-6-6-billion" },
      { title: "TradingKey – UNH Q3 call transcript", url: "https://www.tradingkey.com/news/transcripts/262214757-tradingkey" }
    ]
  },

  PSQL: {
    company: "Pasqal Holding SA", sector: "Technology · Quantum computing (neutral atoms)",
    call: "HOLD", conviction: "Low",
    oneLiner: "French maker of neutral-atom quantum computers, sold on-premise and via cloud access.",
    headline: "Cash-rich new listing, but revenue is tiny and lumpy",
    whyThisCall: [
      "Pasqal listed on Nasdaq on 28 August 2026 through a SPAC merger and raised about $360M. Its first quarter as a public company showed how early this business is: Q3 2026 revenue fell 42% to €3.3M because no quantum processors (QPUs) were sold, versus €3.2M of QPU sales a year earlier. QPU-related services, meaning access, consulting and maintenance, grew 53% to €3.1M.",
      "The balance sheet is the strength: €312.8M of cash and €69.8M of booked and awarded business, with partners including LG CNS and Saudi Arabia's KACST. At debut, the company was valued at about 100 times revenue. HOLD with low conviction: an interesting long-dated quantum option with plenty of runway, but there's no evidence yet of repeatable revenue."
    ],
    keyPoints: [
      "Nasdaq listing 28 Aug 2026 via SPAC, ~$360M raised",
      "Q3 revenue €3.3M (−42%); services €3.1M (+53%)",
      "Cash €312.8M; booked and awarded business €69.8M",
      "Valued at about 100× revenue at debut"
    ],
    catalysts: [
      { event: "Q4 2026 business update", timing: "Early 2027", impact: "Mixed", detail: "Any QPU sale would swing revenue sharply." },
      { event: "Euronext secondary listing", timing: "Announced", impact: "Positive", detail: "Could widen the European investor base." },
      { event: "Partnership conversions (LG CNS, KACST)", timing: "2027", impact: "Positive", detail: "Memoranda of understanding becoming paid contracts." }
    ],
    risks: [
      { risk: "Commercial traction", scenario: "Quantum adoption takes longer than expected; filings warn it may never broadly materialise.", warningSign: "Booked business stays flat over several quarters.", severity: "High" },
      { risk: "Lumpy revenue", scenario: "Quarters without QPU sales show steep revenue drops.", warningSign: "Consecutive quarters with zero QPU sales.", severity: "Medium" },
      { risk: "Valuation & SPAC overhang", scenario: "A high multiple plus warrants (PSQLW) and unlock periods weigh on the share price.", warningSign: "Lock-up expiries and warrant exercises.", severity: "High" },
      { risk: "Competition", scenario: "IonQ, Quantinuum, QuEra and Big Tech reach fault-tolerant systems first.", warningSign: "Rivals win flagship sovereign deals.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), business update 6 Nov 2026",
      summary: "Revenue dropped because no QPU hardware was sold this quarter, while recurring-style services grew. Cash is ample after the listing.",
      metrics: [
        { label: "Revenue", value: "€3.3M", yoy: "−42%", note: "No QPU sales vs €3.2M a year ago" },
        { label: "QPU-related services", value: "€3.1M", yoy: "+53%", note: "" },
        { label: "Grant income", value: "€1.0M", yoy: "vs €0.7M", note: "Incl. tax credits" },
        { label: "Booked & awarded business", value: "€69.8M", yoy: "n/a", note: "Incl. grants and multi-year contracts" },
        { label: "Cash & equivalents", value: "€312.8M", yoy: "n/a", note: "At 30 Sep 2026" }
      ],
      guidance: "No numeric guidance. Management plans disciplined investment into 2027.",
      balanceSheet: "€312.8M in cash. Proceeds go mainly to commercial and technical-sales teams, R&D and production capacity in 2027–28. Seven QPUs deployed; capacity for 13 per year."
    },
    valuation: { summary: "An extremely high revenue multiple for a pre-scale company. It behaves like a venture-stage stock and is very sensitive to sentiment around quantum computing.", metrics: [{ label: "Price/revenue at debut", value: "~100×", context: "The Next Web, Aug 2026" }], peers: ["IonQ", "Rigetti", "D-Wave", "Quantum Computing Inc."] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Pasqal has the money but not yet the revenue. HOLD with low conviction, and keep any position small.",
    dataNotes: ["Listed only since 28 Aug 2026: less than a year of price history, so the 200-day average and long-term trend may be unavailable.", "Figures reported in euros; shares trade in USD."],
    sources: [
      { title: "Pasqal Q3 2026 business update (Finviz)", url: "https://finviz.com/news/418262/pasqal-reports-third-quarter-business-update" },
      { title: "The Quantum Insider – Pasqal Q3 revenue decline", url: "https://thequantuminsider.com/2026/11/06/pasqal-q3-revenue-decline-services-growth/" },
      { title: "TNW – Pasqal is public with $360M", url: "https://thenextweb.com/news/pasqal-nasdaq-debut-psql-360m" },
      { title: "École Polytechnique – Pasqal Nasdaq debut", url: "https://www.polytechnique.edu/en/news/pasqal-co-founded-alain-aspect-and-antoine-browaeys-makes-its-nasdaq-debut" }
    ]
  },

  UBER: {
    company: "Uber Technologies, Inc.", sector: "Industrials · Ride-hailing, delivery & freight",
    call: "BUY", conviction: "Medium",
    oneLiner: "Global platform for rides (Mobility), food and grocery delivery, and freight logistics.",
    headline: "Fifth straight quarter of 20% bookings growth, with record cash generation",
    whyThisCall: [
      "Uber's Q3 2026 showed a scaled platform still growing fast: gross bookings rose 20% to $59.8B, trips grew 16% to 4.1B, and monthly active users rose 14% to 215M. Delivery bookings grew 22% and are catching up with Mobility. Non-GAAP operating income jumped 38% to $2.3B, and trailing-12-month free cash flow hit a record $10.4B.",
      "Adjusted EPS of $0.88 slightly missed estimates, and reported revenue grew only 10% because of business-model changes. But Q4 guidance calls for bookings growth of 18–22% and EPS up 34–39%. Autonomous vehicles are both the biggest risk and an opportunity: Uber is partnering rather than building, targeting about 700 driverless vehicles on its platform by year-end and over 2,000 in 2027. BUY with medium conviction."
    ],
    keyPoints: [
      "Gross bookings +20% to $59.8B (5th straight quarter at 20%+)",
      "Non-GAAP operating income +38% to $2.3B",
      "TTM free cash flow a record $10.4B",
      "Q4 guide: bookings $63.25–65.25B, EPS $0.95–0.99"
    ],
    catalysts: [
      { event: "Q4 2026 results", timing: "Early Feb 2027 (est.)", impact: "Positive", detail: "Guidance implies strong EPS growth." },
      { event: "Robotaxi rollouts with partners", timing: "2026–27", impact: "Mixed", detail: "~700 driverless vehicles by end-2026, >2,000 in 2027." }
    ],
    risks: [
      { risk: "Autonomous disruption", scenario: "Robotaxi operators such as Tesla or Waymo build their own apps and bypass Uber.", warningSign: "Key AV partner launches a competing consumer app.", severity: "High" },
      { risk: "Regulation & labour", scenario: "Driver-classification or pay rules raise costs in major markets.", warningSign: "New EU or US state gig-worker rulings.", severity: "Medium" },
      { risk: "Consumer slowdown", scenario: "Weaker spending hits delivery and ride frequency.", warningSign: "Trips per user stop growing.", severity: "Medium" },
      { risk: "Investment volatility", scenario: "Mark-to-market losses on equity stakes swing GAAP earnings.", warningSign: "Large unrealised investment losses.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 4 Nov 2026",
      summary: "Bookings and profit grew strongly, with record free cash flow. Revenue growth was held down by business-model changes worth about 8 points.",
      metrics: [
        { label: "Gross bookings", value: "$59.8B", yoy: "+20%", note: "Mobility +17% cc, Delivery +23% cc" },
        { label: "Revenue", value: "$14.77B", yoy: "+10%", note: "Model changes cut ~8 pts" },
        { label: "Trips", value: "4.06B", yoy: "+16%", note: "" },
        { label: "Monthly active consumers", value: "215M", yoy: "+14%", note: "" },
        { label: "Non-GAAP operating income", value: "$2.30B", yoy: "+38%", note: "" },
        { label: "Non-GAAP EPS", value: "$0.88", yoy: "+35%", note: "Consensus ~$0.90" },
        { label: "Free cash flow", value: "$2.54B", yoy: "n/a", note: "TTM $10.4B" }
      ],
      guidance: "Q4 2026: gross bookings $63.25–65.25B (+18% to +22% cc), adjusted EBITDA $3.13–3.23B, non-GAAP EPS $0.95–0.99 (+34% to +39%).",
      balanceSheet: "$10.1B of unrestricted cash, equivalents and short-term investments at the end of Q3."
    },
    valuation: { summary: "Strong cash generation now supports the valuation. The main debate is how much autonomous driving changes the long-term take rate.", metrics: [], peers: ["DoorDash", "Lyft", "Grab", "Instacart"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend (returns cash via buybacks).",
    bottomLine: "Growth, margins and cash flow are all moving the right way. BUY with medium conviction, tracking the robotaxi landscape closely.",
    dataNotes: [],
    sources: [
      { title: "Uber Q3 2026 10-Q (SEC)", url: "https://www.sec.gov/Archives/edgar/data/0001543151/000154315126000041/uber-20260930.htm" },
      { title: "Uber Q3 2026 results press release", url: "https://seekingalpha.com/pr/20712391" },
      { title: "Quartr – Uber Q3 2026 summary", url: "https://quartr.com/events/uber-technologies-inc-uber-q3-2026_3PkH0eTw" },
      { title: "24/7 Wall St – Uber Q3 2026", url: "https://247wallst.com/cards/uber-q3-2026-earnings-uber-01m6k6trxhjn4rq4qdym9215wx" }
    ]
  },

  SE: {
    company: "Sea Limited", sector: "Consumer Discretionary · E-commerce, fintech & gaming",
    call: "BUY", conviction: "Medium",
    oneLiner: "Singapore-based owner of Shopee (e-commerce), Monee (digital finance) and Garena (games).",
    headline: "Revenue +43% with all three engines firing, though competition bites",
    whyThisCall: [
      "Sea's Q3 2026 was broad-based: revenue rose 43% to $8.6B, gross profit rose 51% and net income rose 34% to $502.5M. Shopee revenue grew 41% on 23% higher order value (GMV), and its adjusted EBITDA rose 45% to $269M. Monee's revenue jumped 64% as lending expanded, and Garena's bookings grew on Free Fire's strength.",
      "EPS of $0.78 missed estimates of $0.81 as AI and competitive spending rose. TikTok Shop, Lazada and Shein are pressuring prices, and Monee's 90+ day bad loans ticked up to 1.3% from 1.1%. Management still targets around 25% Shopee GMV growth and $1B of Shopee EBITDA for 2026, and is considering a separate Monee listing in one to three years. BUY with medium conviction: strong growth and improving profit, with the risks being competition and credit."
    ],
    keyPoints: [
      "Revenue +43% to $8.6B; net income +34% to $502.5M",
      "Shopee GMV +23% to $39.7B; Shopee EBITDA +45%",
      "Monee revenue +64%; NPL 90+ at 1.3% (from 1.1%)",
      "EPS $0.78 vs $0.81 expected"
    ],
    catalysts: [
      { event: "Q4 2026 results", timing: "Mar 2027 (est.)", impact: "Positive", detail: "Confirms whether Shopee hits $1B adjusted EBITDA for 2026." },
      { event: "Possible Monee listing", timing: "Within 1–3 years", impact: "Positive", detail: "Could unlock value for the fintech arm." }
    ],
    risks: [
      { risk: "E-commerce price war", scenario: "TikTok Shop and others force Shopee to spend more on incentives.", warningSign: "Shopee take rate or EBITDA margin falls.", severity: "High" },
      { risk: "Credit quality", scenario: "Fast loan growth leads to higher defaults in a slowdown.", warningSign: "90+ day NPLs rising above 1.5%.", severity: "Medium" },
      { risk: "Gaming concentration", scenario: "Garena relies heavily on Free Fire; any decline hurts.", warningSign: "Garena bookings fall year on year.", severity: "Medium" },
      { risk: "Rising AI costs", scenario: "AI investment weighs on margins before it pays off.", warningSign: "Operating expenses grow faster than revenue.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 10 Nov 2026",
      summary: "All segments grew strongly and profitability rose, though EPS slightly missed. Shopee remains more than two-thirds of revenue.",
      metrics: [
        { label: "Revenue", value: "$8.58B", yoy: "+43%", note: "Beat ~$8.05B estimate" },
        { label: "Gross profit", value: "$3.9B", yoy: "+51%", note: "" },
        { label: "Net income", value: "$502.5M", yoy: "+34%", note: "EPS $0.78" },
        { label: "Shopee revenue", value: "$6.1B", yoy: "+41%", note: "GMV $39.7B (+23%)" },
        { label: "Shopee adj. EBITDA", value: "$269.2M", yoy: "+45%", note: "" },
        { label: "Monee revenue", value: "$1.6B", yoy: "+64%", note: "Adj. EBITDA $298M (+16%)" },
        { label: "Garena revenue", value: "$840M", yoy: "+29%", note: "Bookings $931M" }
      ],
      guidance: "FY2026 Shopee: GMV growth of about 25% and adjusted EBITDA of about $1B.",
      balanceSheet: "Not detailed in this edition. Monee's 90+ day NPL ratio was 1.3% versus 1.1% a year earlier."
    },
    valuation: { summary: "A growth-at-a-reasonable-price case if Shopee's profits keep compounding. Competitive spending is the swing factor.", metrics: [], peers: ["MercadoLibre", "Grab", "Alibaba (Lazada)", "PDD"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Sea is growing fast and more profitably in all three businesses. BUY with medium conviction, watching Shopee margins and Monee credit quality.",
    dataNotes: [],
    sources: [
      { title: "Sea Q3 2026 results (SEC 6-K)", url: "https://www.sec.gov/Archives/edgar/data/0001703399/000119312526455420/d17880dex991.htm" },
      { title: "Sea Q3 2026 results (Webull)", url: "https://www.webull.com/news/15899275425148928" },
      { title: "Dow Jones – Sea profit rises", url: "https://www.morningstar.com/news/dow-jones/202611104447/sea-profit-rises-on-broad-based-growth-beating-expectations" },
      { title: "Quartr – Sea Q3 2026 summary", url: "https://quartr.com/events/sea-limited-se-q3-2026_3eUtip0X" }
    ]
  },

  BA: {
    company: "The Boeing Company", sector: "Industrials · Aerospace & defence",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Builds commercial jets (737, 787, 777), defence aircraft and space systems, plus aftermarket services.",
    headline: "Record $745B backlog and positive cash, but jet production is still bumpy",
    whyThisCall: [
      "Boeing's Q3 2026 showed real progress: revenue rose about 4% to $24.2B, free cash flow was positive at $464M, the 737-7 and 737-10 were finally certified, and it won the US Navy's F/A-XX next-generation fighter contract. Total backlog reached a record $745B, including more than 6,300 commercial jets, and 363 737 MAX jets were delivered in the first nine months, its fastest pace ever.",
      "But Commercial Airplanes still lost $697M, about double what analysts expected, because of supply-chain and engine delays and a less profitable delivery mix. The timeline to a stable 47-per-month 737 rate has slipped, and nine-month free cash flow is still negative at $-359M. HOLD: the recovery is on track, but production execution has to improve before the stock earns a BUY."
    ],
    keyPoints: [
      "Revenue $24.2B; core loss per share $(0.34)",
      "Free cash flow +$464M (beat ~$325M estimate)",
      "Record $745B backlog; F/A-XX fighter win",
      "Commercial Airplanes loss $697M; 737 rate timing slipped"
    ],
    catalysts: [
      { event: "Q4 2026 results & 2027 cash guide", timing: "Late Jan 2027 (est.)", impact: "Mixed", detail: "2027 free-cash-flow target is key for the stock." },
      { event: "737 rate increase to 47/month", timing: "2027", impact: "Positive", detail: "Needs FAA sign-off and a stable supply chain." },
      { event: "777X first delivery", timing: "2027 target", impact: "Mixed", detail: "Another program that has suffered repeated delays." }
    ],
    risks: [
      { risk: "Production setbacks", scenario: "Engine or supplier problems keep 737 output below target.", warningSign: "Monthly deliveries stuck in the 30s.", severity: "High" },
      { risk: "Quality/regulatory event", scenario: "A new safety incident triggers FAA limits again.", warningSign: "FAA audits or production caps.", severity: "High" },
      { risk: "Cash burn", scenario: "Commercial losses and capex keep full-year free cash flow negative.", warningSign: "Q4 free cash flow below zero.", severity: "Medium" },
      { risk: "Defence fixed-price contracts", scenario: "Cost overruns on fixed-price programs cause charges.", warningSign: "New program charges.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 27 Oct 2026",
      summary: "Much smaller losses than a year ago and positive quarterly cash flow, but the commercial unit remains loss-making.",
      metrics: [
        { label: "Revenue", value: "$24.2B", yoy: "+4%", note: "" },
        { label: "GAAP EPS", value: "$(0.26)", yoy: "vs $(7.14)", note: "Core $(0.34)" },
        { label: "Operating cash flow", value: "$1.50B", yoy: "+33%", note: "Absorbed ~$0.7B DOJ payments" },
        { label: "Free cash flow", value: "$464M", yoy: "vs $238M", note: "9M: $(359)M" },
        { label: "Commercial deliveries", value: "161", yoy: "vs 160", note: "" },
        { label: "Commercial Airplanes margin", value: "(6.5)%", yoy: "vs (48.3)%", note: "Loss $697M" },
        { label: "Total backlog", value: "$745B", yoy: "record", note: ">6,300 jets" }
      ],
      guidance: "Working toward stabilised 737 production at 47 per month (timeline pushed later) and 777X first delivery in 2027.",
      balanceSheet: "$10.0B of undrawn credit facilities. Capex is rising on investments in Charleston and St. Louis."
    },
    valuation: { summary: "The stock is valued on normalised 2027–28 cash flow from the huge backlog. Any production slip delays that payoff.", metrics: [], peers: ["Airbus", "Lockheed Martin", "RTX", "Embraer"] },
    analystView: "Not compiled for this edition.",
    dividend: "Dividend suspended.",
    bottomLine: "Boeing is on the right path, with a record backlog and positive cash, but jet production keeps disappointing. HOLD until the 737 ramp proves stable.",
    dataNotes: [],
    sources: [
      { title: "Boeing – Q3 2026 results", url: "https://boeing.mediaroom.com/2026-10-27-Boeing-Reports-Third-Quarter-Results" },
      { title: "Airways – Boeing Q3 commercial loss", url: "https://airwaysmag.com/new-post/boeing-q3-2026-commercial-loss-cash-flow" },
      { title: "Investing.com – Boeing FCF beats", url: "https://www.streetinsider.com/dr/news.php?id=27236820" },
      { title: "Kalkine – Boeing record backlog", url: "https://kalkine.co.uk/news/announcements/boeing-0boe-posts-q3-2026-revenue-of-242bn-record-745bn-backlog-and-fa-xx-fighter-contract-win" }
    ]
  },

  NVA: {
    company: "Nova Minerals Corp", sector: "Materials · Gold & antimony exploration (Alaska)",
    call: "HOLD", conviction: "Low",
    oneLiner: "Develops Alaska's Estelle gold project and a US-government-backed antimony supply chain.",
    headline: "A strategic antimony story funded by the US government, but still pre-revenue",
    whyThisCall: [
      "Nova is an explorer, not a producer. Its appeal is antimony, a critical mineral used in defence and batteries that the US wants to source at home. A US$43.4M Department of War award fully funds Phase 1, a pilot refinery of up to 600 tonnes a year at Port MacKenzie. Final permits are secured and first production is targeted for 2027. Alongside that sits Estelle, a large gold resource (around 9.9Moz) still at pre-feasibility study stage.",
      "Cash is thin: about $17.8M at 30 September after $9.0M was spent in the quarter, and auditors have flagged going-concern risk. More fundraising, and so dilution, is likely. Joining the Russell 2000/3000 indexes on 11 December may add index-fund buying. HOLD with low conviction: a strategic option on US critical minerals, but it carries high execution and financing risk."
    ],
    keyPoints: [
      "US$43.4M Department of War award funds Phase 1 antimony",
      "Final antimony permits secured; first production targeted 2027",
      "Cash ~$17.8M at 30 Sep 2026; ~$9M spent in the quarter",
      "Joins Russell 2000/3000 on 11 Dec 2026"
    ],
    catalysts: [
      { event: "Russell index inclusion", timing: "11 Dec 2026", impact: "Positive", detail: "Brings index-fund demand and visibility." },
      { event: "Pilot antimony production", timing: "2027", impact: "Positive", detail: "First product would de-risk the antimony plan." },
      { event: "Estelle gold PFS", timing: "TBA", impact: "Mixed", detail: "Defines the economics of the gold project." }
    ],
    risks: [
      { risk: "Funding & dilution", scenario: "Low cash and ongoing spend force equity raises at lower prices.", warningSign: "New share placement or at-the-market program.", severity: "High" },
      { risk: "Execution delays", scenario: "Pilot plant commissioning in remote Alaska slips beyond 2027.", warningSign: "Revised production timeline.", severity: "High" },
      { risk: "Going concern", scenario: "Auditors' doubt about ongoing funding becomes a real constraint.", warningSign: "Repeated going-concern language without new funding.", severity: "Medium" },
      { risk: "Commodity prices", scenario: "Gold or antimony prices fall and hurt project economics.", warningSign: "Sharp antimony price decline.", severity: "Medium" }
    ],
    financials: {
      period: "Quarter ended 30 Sep 2026, reported 13 Nov 2026",
      summary: "Pre-revenue. Spending focused on antimony plant preparation, drilling and gold studies, with government funding supporting the antimony work.",
      metrics: [
        { label: "Revenue", value: "None", yoy: "n/a", note: "Explorer/developer" },
        { label: "Cash & equivalents", value: "~$17.8M", yoy: "n/a", note: "At 30 Sep 2026" },
        { label: "Cash spent in quarter", value: "~$9.0M", yoy: "n/a", note: "" },
        { label: "DoW funding award", value: "US$43.4M", yoy: "n/a", note: "Defense Production Act Title III" },
        { label: "Planned pilot capacity", value: "up to 600 tpa", yoy: "n/a", note: "Processing capacity 216,000 tpa" }
      ],
      guidance: "First antimony production targeted for 2027. Gold PFS work is ongoing.",
      balanceSheet: "About $17.8M in cash with no reported debt (per earlier quarters). Auditors flagged going-concern uncertainty in the annual report."
    },
    valuation: { summary: "Valued on resource potential and the strategic value of the antimony project, not on earnings. Highly speculative.", metrics: [], peers: ["Perpetua Resources", "United States Antimony", "Larvotto Resources"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Nova offers a US-government-backed critical-minerals angle plus a large gold resource, but it's pre-revenue and low on cash. HOLD with low conviction and keep any position small.",
    dataNotes: ["Listed on NYSE American and ASX under NVA.", "Cash figure is in US dollars as reported in the September 2026 quarterly update."],
    sources: [
      { title: "Nova Minerals – Sep 2026 quarter (Finviz)", url: "https://finviz.com/news/422478/nova-minerals-reports-strong-quarterly-progress-secures-final-antimony-permits-advancing-towards-2027-production" },
      { title: "Nova – 216,000 tpa processing capacity", url: "https://finviz.com/news/419792/nova-minerals-confirms-216000-tpa-processing-capacity-advancing-alaskas-critical-minerals-hub" },
      { title: "Proactive – Nova joins Russell 2000", url: "https://proactiveinvestors.com/companies/news/1103191" },
      { title: "Panabee – Nova annual report (going concern)", url: "https://www.panabee.com/news/nova-minerals-earnings-2026-annual" }
    ]
  },
};
