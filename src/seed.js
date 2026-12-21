// Bagz v2.1.0 – pre-generated base analyses (no API calls). 23 stocks: 12 original + 11 added in v2.1.0.
// v2.5.0 adds BCRX (BioCryst), researched 18 Dec 2026 from the Q3 2026 results and the 16 Dec BCX17725 data.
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
  // ---------------------------------------------------------------- added in v2.1.0 (researched 11 Dec 2026)

  NVO: {
    company: "Novo Nordisk A/S", sector: "Health Care · Pharmaceuticals (diabetes & obesity)",
    call: "BUY", conviction: "Medium",
    oneLiner: "Danish drugmaker behind Ozempic and Wegovy, the GLP-1 medicines for diabetes and obesity.",
    headline: "The Wegovy pill is reviving growth, and the 2026 outlook just went up",
    whyThisCall: [
      "Q3 2026 showed the turnaround starting: sales rose 4% at constant exchange rates (CER) to DKK 79.2B, with both the US and international businesses growing again. Obesity sales jumped 22% at CER, led by the Wegovy pill, which launched in the US on 5 January and has passed 8M prescriptions. Management calls it the strongest-ever GLP-1 volume launch in the US. Adjusted operating profit rose 27% at CER, and the full-year outlook was raised to −2% to +2% growth (from −6% to 0%), with free cash flow now guided at DKK 60–70B.",
      "The problems are real. Diabetes sales are still falling (−5% at CER), US prices are under pressure from the most-favoured-nation (MFN) pricing deal and competition, and the heart drug ziltivekimab failed in Phase 3 (DKK 4.6B write-down). But at about $40 per ADR the shares are down ~19% over a year and well below the 52-week high, while the business is growing again, generating heavy cash and buying back stock. BUY: the pill plus CagriSema (US launch planned early 2027) give a credible path back to growth."
    ],
    keyPoints: [
      "Q3 sales DKK 79.2B, +4% at CER; obesity +22% at CER",
      "Wegovy pill: >8M US prescriptions since January launch",
      "2026 outlook raised to −2% to +2% (sales and adjusted operating profit, CER)",
      "DKK 8.7B non-cash impairments in Q3 (ziltivekimab, factory right-sizing)"
    ],
    catalysts: [
      { event: "CagriSema US launch", timing: "Early 2027 (subject to approval)", impact: "Positive", detail: "Next-generation obesity drug; 21% weight loss at week 68 in REDEFINE 9." },
      { event: "Wegovy pill expands", timing: "2027", impact: "Positive", detail: "Now in 8 markets; more than 20 expected in 2027." },
      { event: "Ozempic pill 25 mg FDA decision", timing: "Q4 2026", impact: "Mixed", detail: "An oral option for diabetes, where sales are still shrinking." },
      { event: "FY2026 results & 2027 outlook", timing: "Early Feb 2027 (est.)", impact: "Mixed", detail: "First look at 2027 growth after MFN price cuts." }
    ],
    risks: [
      { risk: "US price erosion", scenario: "MFN pricing, insurer pressure and reduced Medicaid obesity coverage cut realised prices faster than volume grows.", warningSign: "US sales fall again at CER despite rising prescriptions.", severity: "High" },
      { risk: "Competition", scenario: "Eli Lilly and newer oral GLP-1s take share in obesity and diabetes.", warningSign: "Wegovy pill new-to-brand share falls well below ~80%.", severity: "High" },
      { risk: "Pipeline setbacks", scenario: "More late-stage failures like ziltivekimab lead to further write-downs.", warningSign: "Delays or weak data for CagriSema or zenagamtide.", severity: "Medium" },
      { risk: "Shrinking diabetes franchise", scenario: "Ozempic and insulin declines offset obesity gains.", warningSign: "Diabetes sales decline steepens beyond −5% at CER.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 4 Nov 2026",
      summary: "Sales grew at CER in both operating units, driven by obesity. Reported profit fell because of DKK 8.7B of non-cash impairments, but adjusted profit and free cash flow were strong.",
      metrics: [
        { label: "Sales", value: "DKK 79.2B", yoy: "+4% CER", note: "+6% in DKK" },
        { label: "Obesity care sales", value: "DKK 26.1B", yoy: "+22% CER", note: "" },
        { label: "Diabetes care sales", value: "DKK 47.5B", yoy: "−5% CER", note: "" },
        { label: "Wegovy pill sales", value: "DKK 5.4B", yoy: "new", note: "Launched Jan 2026" },
        { label: "Adjusted operating profit", value: "DKK 31.7B", yoy: "+27% CER", note: "Reported DKK 23.0B (−9% CER)" },
        { label: "Net profit", value: "DKK 16.7B", yoy: "−16%", note: "Diluted EPS DKK 3.79" },
        { label: "9M free cash flow", value: "DKK 83.8B", yoy: "+18%", note: "" }
      ],
      guidance: "2026 (raised 4 Nov): adjusted sales and adjusted operating profit growth of −2% to +2% at CER (was −6% to 0%); free cash flow DKK 60–70B (was 45–55B); capex around DKK 50B.",
      balanceSheet: "Returned DKK 61.9B to shareholders in the first nine months (DKK 51.9B dividends, DKK 10.0B buybacks) under a buyback programme of up to DKK 15B."
    },
    valuation: { summary: "Trades well below its 52-week high after two years of downgrades. If the raised outlook holds and the pill keeps ramping, today's price assumes little growth.", metrics: [], peers: ["Eli Lilly", "AstraZeneca", "Roche"] },
    analystView: "Not compiled for this edition.",
    dividend: "Pays an interim and a final dividend each year (DKK 51.9B paid in the first nine months of 2026).",
    bottomLine: "The Wegovy pill has restarted growth and the 2026 outlook was raised, but US pricing and a shrinking diabetes business are real headwinds. BUY with medium conviction.",
    dataNotes: ["NVO is the NYSE-listed ADR (1 ADR = 1 B share).", "Adjusted figures exclude a DKK 26.8B Q1 2026 340B rebate provision reversal (no cash impact)."],
    sources: [
      { title: "Novo Nordisk Q3 2026 company announcement (SEC 6-K)", url: "https://www.sec.gov/Archives/edgar/data/0000353278/000162828026069805/caq32026.htm" },
      { title: "Investing.com – Novo Nordisk Q3 2026 slides", url: "https://www.investing.com/news/company-news/novo-nordisk-q3-2026-slides-sales-recover-outlook-raised-on-glp1-growth-93CH-4999416" },
      { title: "Motley Fool – Q3 2026 earnings call transcript", url: "https://www.fool.com/earnings/call-transcripts/2026/11/04/novo-nordisk-nvo-q3-2026-earnings-call-transcript/" }
    ]
  },

  LI: {
    company: "Li Auto Inc.", sector: "Consumer Discretionary · Electric vehicles (China)",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Chinese maker of premium extended-range (EREV) and battery-electric family SUVs.",
    headline: "Margins bounced back and cash flow turned positive, but Q4 guidance disappointed",
    whyThisCall: [
      "Q3 2026 was a clear recovery from a rough Q2: deliveries rose 7.2% to 99,964, revenue grew 5.4% to RMB28.8B, and gross margin jumped to 16.7% from 11.0% in Q2. The net loss shrank to RMB310M (from RMB1.7B in Q2), and free cash flow swung to a positive RMB2.0B. New models (the new Li MEGA, Li i9 and 2026 Li i6) started deliveries in September–October, and Europe deliveries begin in Q1 2027.",
      "The worry is growth. Q4 guidance of 110,000–115,000 deliveries is only 0.7%–5.3% higher than a year ago, and reports say it fell short of what the market expected. China's EV price war is still squeezing everyone. The balance sheet is the safety net: a RMB88.2B (~US$13.2B) cash position and US$694M of buybacks so far. HOLD: cheap and cash-rich, but we want to see a profitable Q4 and the new models selling before buying."
    ],
    keyPoints: [
      "Q3 deliveries 99,964 (+7.2%); revenue RMB28.8B (+5.4%)",
      "Gross margin 16.7% (Q2: 11.0%); free cash flow +RMB2.0B",
      "Q4 guide: 110–115k deliveries (+0.7% to +5.3% YoY)",
      "Cash position RMB88.2B; ~US$694M of shares bought back"
    ],
    catalysts: [
      { event: "Monthly deliveries", timing: "Early each month", impact: "Mixed", detail: "Shows whether the new MEGA, i9 and i6 are selling." },
      { event: "Q4 2026 results", timing: "Mar 2027 (est.)", impact: "Mixed", detail: "Will show if Li Auto returned to profit in Q4." },
      { event: "Europe launch (Li 6)", timing: "Q1 2027", impact: "Positive", detail: "Deliveries start in the Netherlands and Norway." }
    ],
    risks: [
      { risk: "China price war", scenario: "Discounting by rivals forces price cuts and margins slip back toward Q2 levels.", warningSign: "Vehicle margin falls back below 12%.", severity: "High" },
      { risk: "Weak demand", scenario: "Q4 deliveries land at the bottom of guidance and 2027 volumes stall.", warningSign: "Monthly deliveries below ~35k in Nov–Dec.", severity: "High" },
      { risk: "BEV transition", scenario: "Battery-electric models fail to match the success of the EREV range.", warningSign: "Slow i-series sales after launch.", severity: "Medium" },
      { risk: "China/US listing risk", scenario: "Geopolitics or audit rules hit US-listed Chinese stocks.", warningSign: "New US delisting or investment restrictions.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 25 Nov 2026",
      summary: "Revenue and deliveries grew modestly while margins recovered sharply from Q2. Still a small net loss, but operating cash flow was RMB3.2B.",
      metrics: [
        { label: "Deliveries", value: "99,964", yoy: "+7.2%", note: "" },
        { label: "Total revenue", value: "RMB28.8B (US$4.3B)", yoy: "+5.4%", note: "+12.3% QoQ" },
        { label: "Vehicle margin", value: "15.3%", yoy: "vs 15.5%", note: "Q2 2026: 9.4%" },
        { label: "Gross margin", value: "16.7%", yoy: "vs 16.3%", note: "Q2 2026: 11.0%" },
        { label: "Net loss", value: "RMB310M (US$46M)", yoy: "narrowed 50%", note: "Non-GAAP loss RMB113M" },
        { label: "Free cash flow", value: "+RMB2.0B", yoy: "vs −RMB8.9B", note: "" }
      ],
      guidance: "Q4 2026: deliveries 110,000–115,000 (+0.7% to +5.3% YoY); revenue RMB31.7–33.1B (+10.1% to +15.1% YoY).",
      balanceSheet: "Cash position of RMB88.2B (~US$13.2B) at 30 Sep 2026 against about RMB10.3B of borrowings. ~US$694M repurchased under a US$1B buyback programme."
    },
    valuation: { summary: "Near its 52-week low with a large net cash pile, so the market is pricing in little growth. A return to profit would likely re-rate the shares.", metrics: [], peers: ["BYD", "NIO", "XPeng", "AITO (Seres)"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Margins and cash flow are recovering and the balance sheet is very strong, but growth guidance is soft in a brutal price war. HOLD until Q4 proves the profit turn.",
    dataNotes: ["LI is the Nasdaq-listed ADS (1 ADS = 2 Class A shares); also listed in Hong Kong (HKEX: 2015).", "Reports of a Q4 profitability target come from earnings-call coverage, not the press release."],
    sources: [
      { title: "Li Auto Q3 2026 results (SEC 6-K)", url: "https://www.sec.gov/Archives/edgar/data/0001791706/000110465926131768/tm2630657d1_ex99-1.htm" },
      { title: "The EV Report – Li Auto Q3 2026", url: "https://theevreport.com/li-auto-q3-2026-results-revenue-deliveries-margin" },
      { title: "BigGo Finance – Q4 guidance misses expectations", url: "https://finance.biggo.com/news/2a2f2cc5-210a-474d-aba1-ce6b538cfb26" }
    ]
  },

  GFS: {
    company: "GlobalFoundries Inc.", sector: "Information Technology · Semiconductor foundry",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Contract chipmaker for specialty chips (RF, auto, silicon photonics), with fabs in the US, Europe and Singapore.",
    headline: "Record margins and AI-optics demand, but dilution and a big capex bill weigh on the stock",
    whyThisCall: [
      "Operationally Q3 2026 was strong: revenue rose 13% to $1.899B (top half of guidance), non-IFRS gross margin hit a record 31.4%, and non-IFRS EPS was $0.53. Management highlighted record growth in Communications Infrastructure & Data Center, helped by silicon photonics and optical transceivers for AI data centres. Q4 is guided to about $2.0B, and new deals (a $2B TSMC interposer agreement, a Marvell expansion, a US–Japan fab initiative) support the long-term story.",
      "But shareholders are paying for it. GF issued 9.9M shares to the US government, causing a $441M non-cash charge and an IFRS net loss of $270M, and more issuances are expected. Operating cash flow fell to $341M from $595M, and reports say 2027 capex will rise sharply. The stock has crashed from about $90 to $36, close to its 52-week low. HOLD: the business is improving, but we'd wait for clarity on dilution and 2027 cash flow."
    ],
    keyPoints: [
      "Revenue $1.899B (+13% YoY, +6% QoQ); record 31.4% non-IFRS gross margin",
      "$441M non-cash charge from issuing 9.9M shares to the US government",
      "Q4 guide: revenue $2.0B ± $25M, non-IFRS EPS $0.59 ± $0.05",
      "New $0.12 quarterly dividend, payable 14 Jan 2027"
    ],
    catalysts: [
      { event: "Q4 2026 results & 2027 capex plan", timing: "Feb 2027 (est.)", impact: "Mixed", detail: "The size of 2027 capex and further share issuance will drive the stock." },
      { event: "Silicon photonics ramp", timing: "2027", impact: "Positive", detail: "AI data-centre optics is the fastest-growing part of the business." },
      { event: "TSMC interposer volume", timing: "H1 2028", impact: "Positive", detail: "$2B multi-year US-made silicon interposer deal for CoWoS." }
    ],
    risks: [
      { risk: "Ongoing dilution", scenario: "More shares are issued to the US government, adding charges and diluting EPS.", warningSign: "New share issuance announcements.", severity: "High" },
      { risk: "Capex and cash flow", scenario: "A big 2027 capex step-up pushes free cash flow negative.", warningSign: "2027 capex guide well above 2026.", severity: "Medium" },
      { risk: "Cyclical end-markets", scenario: "Smartphone, auto or industrial demand weakens.", warningSign: "Q1 2027 guide below seasonal norms.", severity: "Medium" },
      { risk: "Customer concentration", scenario: "A few large customers (e.g. Qualcomm, Marvell) cut orders.", warningSign: "Lower wafer shipments or utilisation.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 4 Nov 2026",
      summary: "Revenue and margins at the high end of guidance; an IFRS loss came only from a non-cash charge tied to shares issued to the US government. Cash flow weakened.",
      metrics: [
        { label: "Revenue", value: "$1.899B", yoy: "+13%", note: "+6% QoQ" },
        { label: "Non-IFRS gross margin", value: "31.4%", yoy: "vs 26.0%", note: "Record; IFRS 30.1%" },
        { label: "IFRS net loss", value: "$(270)M", yoy: "vs $249M profit", note: "$441M non-cash charge" },
        { label: "Non-IFRS EPS", value: "$0.53", yoy: "vs $0.41", note: "" },
        { label: "Operating cash flow", value: "$341M", yoy: "vs $595M", note: "" },
        { label: "Adjusted free cash flow", value: "$136M", yoy: "n/a", note: "7.2% margin" }
      ],
      guidance: "Q4 2026: revenue $2,000M ± $25M; non-IFRS gross margin 31.5% ± 1pt; non-IFRS EPS $0.59 ± $0.05. Excludes further non-cash charges from share issuances to the US government.",
      balanceSheet: "$3.2B of cash and marketable securities against about $1.1B of debt at 30 Sep 2026."
    },
    valuation: { summary: "Roughly 15–16x an annualised Q4 non-IFRS EPS run rate, cheap for a business growing low double digits, but dilution and rising capex explain the discount.", metrics: [], peers: ["TSMC", "UMC", "Tower Semiconductor"] },
    analystView: "Not compiled for this edition.",
    dividend: "$0.12 per share quarterly (payable 14 Jan 2027, record date 22 Dec 2026).",
    bottomLine: "Better margins and an AI-optics tailwind, offset by dilution to the US government and a heavy capex cycle. HOLD until 2027 cash flow is clearer.",
    dataNotes: ["End-market revenue figures were not disclosed in the release; growth comments are from management.", "Reports of a sharp 2027 capex increase come from post-earnings coverage."],
    sources: [
      { title: "GlobalFoundries Q3 2026 results (SEC 6-K)", url: "https://www.sec.gov/Archives/edgar/data/0001709048/000170904826000259/globalfoundries3q2026earni.htm" },
      { title: "Yahoo Finance – GF Q3 earnings call highlights", url: "https://finance.yahoo.com/technology/articles/globalfoundries-q3-earnings-call-highlights-171439902.html" },
      { title: "Finviz – capex bill and dilution", url: "https://finviz.com/news/415654/globalfoundries-misses-the-whisper-by-a-penny-but-accelerating-ai-growth-arrives-with-a-4-billion-capex-bill-and-more-dilution" }
    ]
  },

  HQ: {
    company: "Horizon Quantum Holdings Ltd.", sector: "Information Technology · Quantum computing software",
    call: "HOLD", conviction: "Low",
    oneLiner: "Singapore company building software tools (the Triple Alpha IDE) that let developers write programs for any quantum computer.",
    headline: "Well funded and pre-revenue: a pure bet on quantum software",
    whyThisCall: [
      "Horizon Quantum listed on Nasdaq in March 2026 through a SPAC deal with dMY Squared, raising about $120M. It sells no products yet: Q3 2026 revenue was zero. The headline net profit of $33.4M is an accounting effect (a $43.1M gain because its warrants lost value as the share price fell). Underneath, operating costs rose to about $10.5M and the adjusted EBITDA loss widened to $6.3M.",
      "The positives are a solid cash pile of $102.8M (about 2.5 years of runway at the current ~$10M a quarter), hardware testbeds including an IonQ system, and a plan to buy Entropica Labs for about $27M in shares. But the shares have fallen from a high near $38 to about $9, and commercial traction is unproven. HOLD with low conviction: only a small, speculative position makes sense until revenue appears."
    ],
    keyPoints: [
      "No revenue yet; adjusted EBITDA loss $6.3M in Q3",
      "Q3 'profit' of $33.4M came from a $43.1M non-cash warrant gain",
      "Cash $102.8M at 30 Sep 2026 (down $10.5M in the quarter)",
      "Non-binding plan to acquire Entropica Labs for ~$27M in shares"
    ],
    catalysts: [
      { event: "Entropica Labs deal", timing: "2027 (if signed)", impact: "Mixed", detail: "Adds quantum algorithm talent but issues more shares." },
      { event: "First commercial contracts", timing: "TBA", impact: "Positive", detail: "Any paid Triple Alpha deals would validate the model." },
      { event: "Quantum sector sentiment", timing: "Ongoing", impact: "Mixed", detail: "Quantum stocks move together and swing hard on news." }
    ],
    risks: [
      { risk: "No revenue", scenario: "Customers keep experimenting for free and paid adoption takes years.", warningSign: "Still zero revenue through 2027.", severity: "High" },
      { risk: "Dilution", scenario: "All-stock deals and future raises dilute existing holders.", warningSign: "New share issuance or ATM programme.", severity: "Medium" },
      { risk: "Volatility", scenario: "Speculative quantum names fall sharply in risk-off markets.", warningSign: "Broad tech sell-off.", severity: "High" },
      { risk: "Competition", scenario: "Big tech (IBM, Google, Microsoft) give away rival software tools.", warningSign: "Major free SDK releases aimed at the same users.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 10 Nov 2026",
      summary: "Pre-revenue. Spending is rising as the company hires and builds hardware testbeds; the reported profit is a non-cash warrant gain.",
      metrics: [
        { label: "Revenue", value: "$0", yoy: "n/a", note: "" },
        { label: "Operating loss", value: "~$10.5M", yoy: "vs ~$4.9M opex", note: "" },
        { label: "R&D expense", value: "$4.5M", yoy: "vs $2.0M", note: "" },
        { label: "Net income", value: "$33.4M", yoy: "n/a", note: "Includes $43.1M warrant gain" },
        { label: "Adjusted EBITDA", value: "$(6.3)M", yoy: "vs $(3.0)M", note: "" },
        { label: "Cash", value: "$102.8M", yoy: "n/a", note: "$113.3M at 30 Jun" }
      ],
      guidance: "No financial guidance given.",
      balanceSheet: "$102.8M of cash at 30 Sep 2026 and no reported debt. Warrants (HQWWW) remain outstanding and create non-cash swings in profit."
    },
    valuation: { summary: "Valued on the long-term promise of quantum computing, not on sales. Market value is a few times its cash balance.", metrics: [], peers: ["IonQ", "Rigetti", "D-Wave", "Quantum Computing Inc."] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Funded for a couple of years but with no revenue yet, Horizon Quantum is a high-risk option on quantum software. HOLD with low conviction and keep any position small.",
    dataNotes: ["Listed on Nasdaq since 20 Mar 2026 after merging with dMY Squared Technology Group."],
    sources: [
      { title: "Horizon Quantum Q3 2026 results (SEC 6-K)", url: "https://www.sec.gov/Archives/edgar/data/0002088256/000121390026117746/ea031142601ex99-1.htm" },
      { title: "The Quantum Insider – Horizon Quantum Q3 2026", url: "https://thequantuminsider.com/2026/11/10/horizon-quantum-third-quarter-2026-financial-results/" },
      { title: "Quantum Computing Report – Q3 2026 and Entropica LOI", url: "https://quantumcomputingreport.com/horizon-quantum-announces-q3-2026-financial-results-advances-triple-alpha-pulse-integration-with-oqc-and-announces-intent-to-acquire-entropica-labs/" }
    ]
  },

  INO: {
    company: "Inovio Pharmaceuticals, Inc.", sector: "Health Care · Biotechnology (DNA medicines)",
    call: "HOLD", conviction: "Low",
    oneLiner: "Develops DNA medicines delivered by its CELLECTRA device; first product VOCERYQ treats a rare airway disease.",
    headline: "First FDA approval is in hand; now it has to sell",
    whyThisCall: [
      "On 30 October 2026 the FDA granted accelerated approval to VOCERYQ (formerly INO-3107) to reduce surgeries in adults with recurrent respiratory papillomatosis (RRP), a rare disease caused by HPV. It's Inovio's first approved product after decades of trials. Orders are expected to start about 60 days after approval, with full field deployment in Q1 2027. A confirmatory study is required to keep the approval.",
      "Money is the other story. The Q3 net loss was $49.2M (including a $26.9M non-cash warrant loss), and cash was only $48.4M before a November offering raised ~$80.5M net plus $10.9M from warrants. That extends the runway into late Q4 2027, but at the cost of heavy dilution, and it's a small market where a rival therapy is already sold. HOLD with low conviction: the launch is the test, so watch early sales and reimbursement."
    ],
    keyPoints: [
      "VOCERYQ FDA accelerated approval on 30 Oct 2026 (adult RRP)",
      "Full commercial launch expected Q1 2027; EU filing planned by end-2026",
      "Cash $48.4M at 30 Sep + ~$80.5M offering + $10.9M warrants",
      "Runway into late Q4 2027; Q4 2026 cash burn ~$21M"
    ],
    catalysts: [
      { event: "VOCERYQ commercial launch", timing: "Q1 2027", impact: "Positive", detail: "First product revenue; reimbursement for most patients expected within ~9 months." },
      { event: "Confirmatory study protocol", timing: "Draft by end-2026; final mid-2027", impact: "Mixed", detail: "Needed to keep the accelerated approval." },
      { event: "EU conditional approval filing", timing: "End-2026", impact: "Positive", detail: "Would open a second market." }
    ],
    risks: [
      { risk: "Slow launch", scenario: "Few patients start treatment and insurers are slow to pay.", warningSign: "Weak first-quarter sales in 2027.", severity: "High" },
      { risk: "Competition", scenario: "Precigen's PAPZIMEOS, already approved for RRP, keeps most of the small market.", warningSign: "Low share of new RRP patients.", severity: "High" },
      { risk: "Dilution", scenario: "More equity raises are needed before sales cover costs.", warningSign: "New offering in 2027.", severity: "High" },
      { risk: "Regulatory", scenario: "The confirmatory study fails or is delayed and the approval is at risk.", warningSign: "FDA disagreement on the protocol.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 10 Nov 2026",
      summary: "Pre-commercial. R&D spending fell while sales and admin costs rose ahead of launch; the net loss was inflated by a non-cash warrant loss.",
      metrics: [
        { label: "Revenue", value: "~$0.3M", yoy: "n/a", note: "Collaborative revenue" },
        { label: "Total operating expenses", value: "$19.8M", yoy: "vs $21.2M", note: "" },
        { label: "Net loss", value: "$49.2M", yoy: "vs $45.5M", note: "$(0.50) per share" },
        { label: "Warrant fair-value loss", value: "$26.9M", yoy: "non-cash", note: "" },
        { label: "Cash & short-term investments", value: "$48.4M", yoy: "n/a", note: "Before ~$80.5M Nov raise" }
      ],
      guidance: "Cash runway into late Q4 2027 (excluding VOCERYQ revenue and any new financing). Q4 2026 operational cash burn about $21M.",
      balanceSheet: "Pro forma cash of roughly $140M after the November offering and warrant exercises."
    },
    valuation: { summary: "A small-cap biotech valued on one rare-disease launch. Revenue visibility is very low until 2027 sales data arrive.", metrics: [], peers: ["Precigen", "Vaxart", "Ocugen"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "A real approval and a funded launch, but in a small market with competition and ongoing dilution. HOLD with low conviction until early sales show demand.",
    dataNotes: ["Some figures come from summaries of the 10 Nov 2026 release; the November offering's share price was not available."],
    sources: [
      { title: "StockTitan – Inovio Q3 2026 results and VOCERYQ approval", url: "https://www.stocktitan.net/news/INO/inovio-reports-third-quarter-2026-financial-results-and-recent-qlafwhltbdl7.html" },
      { title: "Yahoo Finance – Inovio Q3 2026 call highlights", url: "https://finance.yahoo.com/healthcare/articles/inovio-pharmaceuticals-inc-ino-q3-110351023.html" },
      { title: "Motley Fool – Inovio Q3 2026 call transcript", url: "https://www.fool.com/earnings/call-transcripts/2026/11/10/inovio-ino-q3-2026-earnings-call-transcript/" }
    ]
  },

  AKAM: {
    company: "Akamai Technologies, Inc.", sector: "Information Technology · Cloud security & edge computing",
    call: "BUY", conviction: "Medium",
    oneLiner: "Runs one of the world's largest edge networks, selling security, content delivery and cloud computing.",
    headline: "From slow CDN to AI-cloud growth story, with $14B of signed commitments",
    whyThisCall: [
      "Q3 2026 revenue rose 6% to $1.122B and beat estimates (non-GAAP EPS $1.77 vs ~$1.67 expected). Security grew 9% to $622M and Cloud Infrastructure Services (CIS) grew 34% to $109M, while old-style content delivery shrank 3%. The big news is the pipeline: CEO Tom Leighton says Akamai has signed more than $14B of multi-year commitments this year, and the company guides 2027 CIS revenue of $1.1–1.3B and total revenue growth of 17–22%, with 2028 revenue above $7B.",
      "The cost is margins and cash: GAAP operating income fell 35%, capex was 41% of revenue, no shares were bought back in Q3, and there's ~$7.6B of convertible debt. Still, at about $108 and roughly 16x this year's EPS guide, the stock prices in far less than the 2027–28 targets imply. BUY with medium conviction: the plan is ambitious, so watch whether CIS ramps on time."
    ],
    keyPoints: [
      "Revenue $1.122B (+6%); non-GAAP EPS $1.77 beat",
      "CIS +34% to $109M; Security +9% to $622M; Delivery −3%",
      ">$14B of multi-year commitments signed in 2026",
      "2027 guide: CIS $1.1–1.3B, revenue growth 17–22% (FX-adjusted)"
    ],
    catalysts: [
      { event: "Q4 2026 results", timing: "Feb 2027 (est.)", impact: "Mixed", detail: "Confirms the 2027 plan and capex needs." },
      { event: "CIS / AI inference ramp", timing: "2027", impact: "Positive", detail: "Akamai Inference and Agent Sandbox launched; commitments start converting to revenue." },
      { event: "Buybacks resume", timing: "TBA", impact: "Positive", detail: "No repurchases in Q3 after $616M in the first half." }
    ],
    risks: [
      { risk: "Execution on CIS", scenario: "Data-centre build-outs or customer ramps slip, missing the 2027 target.", warningSign: "CIS growth slows below ~30%.", severity: "High" },
      { risk: "Margin squeeze", scenario: "Heavy capex and depreciation keep cutting profit.", warningSign: "Non-GAAP operating margin falls below 24%.", severity: "Medium" },
      { risk: "Delivery decline", scenario: "Legacy content delivery shrinks faster.", warningSign: "Delivery revenue falling more than 5% YoY.", severity: "Medium" },
      { risk: "Customer concentration", scenario: "A few large AI customers account for most commitments.", warningSign: "Contract delays or cancellations.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 5 Nov 2026",
      summary: "Modest overall growth with fast growth in cloud infrastructure and security. Profits fell on investment spending, but cash generation stayed solid.",
      metrics: [
        { label: "Revenue", value: "$1.122B", yoy: "+6%", note: "+7% FX-adjusted" },
        { label: "Security revenue", value: "$622M", yoy: "+9%", note: "" },
        { label: "Cloud Infrastructure Services", value: "$109M", yoy: "+34%", note: "" },
        { label: "Delivery & other", value: "$391M", yoy: "−3%", note: "" },
        { label: "Non-GAAP EPS", value: "$1.77", yoy: "−5%", note: "GAAP $0.77" },
        { label: "Operating cash flow", value: "$433M", yoy: "n/a", note: "39% of revenue" },
        { label: "Capex", value: "$464M", yoy: "n/a", note: "41% of revenue" }
      ],
      guidance: "Q4 2026: revenue $1.145–1.170B, non-GAAP EPS $1.50–1.70. FY2026: revenue $4.440–4.465B, non-GAAP EPS $6.47–6.68. 2027: CIS $1.1–1.3B and 17–22% total growth; 2028 revenue above $7.0B.",
      balanceSheet: "$4.24B of cash and marketable securities vs ~$7.6B of convertible notes at 30 Sep 2026. No buybacks in Q3 (5M shares for $616M earlier in 2026)."
    },
    valuation: { summary: "About 16x the midpoint of 2026 non-GAAP EPS guidance. If the 2027–28 growth targets are hit, that multiple looks low; if not, it's fair for a slow grower.", metrics: [], peers: ["Cloudflare", "Fastly", "Zscaler", "CoreWeave"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Akamai is spending heavily to become an AI-cloud company and has the signed commitments to back it up. BUY with medium conviction, while tracking CIS growth each quarter.",
    dataNotes: ["2027 and 2028 targets are company guidance, not analyst estimates."],
    sources: [
      { title: "Akamai Q3 2026 results (SEC 8-K Ex. 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0001086222/000108622226000097/exhibit991-q32026.htm" },
      { title: "Akamai IR – Q3 2026 release", url: "https://www.ir.akamai.com/news-releases/news-release-details/akamai-reports-third-quarter-2026-financial-results" },
      { title: "Yahoo Finance – Akamai Q3 beats estimates", url: "https://finance.yahoo.com/markets/stocks/articles/akamai-q3-earnings-beat-estimates-151200534.html" }
    ]
  },

  NEXN: {
    company: "Nexxen International Ltd.", sector: "Communication Services · Ad tech (CTV & video)",
    call: "BUY", conviction: "Medium",
    oneLiner: "Ad-tech platform helping advertisers buy video and connected-TV (CTV) ads, with a data deal with TV-maker V (formerly VIDAA).",
    headline: "Record quarter, booming CTV and a debt-free balance sheet at a modest valuation",
    whyThisCall: [
      "Q3 2026 was a record: revenue rose 9% to $102.9M, contribution ex-TAC (revenue after paying publishers) rose 8% to $100.3M, and CTV revenue jumped 39% to $34.1M, now 35% of programmatic revenue. Adjusted EBITDA rose 22% to $34.5M (34% margin) and diluted EPS more than doubled to $0.18. Management reaffirmed 2026 guidance after three raises this year, expects a record Q4 and called October its best month ever.",
      "The balance sheet is clean: $152.9M of cash, no long-term debt, and buybacks set to resume in Q4 under a $40M authorisation. The stock is up ~46% this year and close to its 52-week high, so some good news is priced in, but on 2026 EBITDA guidance of $122–132M it is still cheap for a profitable CTV grower. BUY with medium conviction."
    ],
    keyPoints: [
      "Contribution ex-TAC $100.3M (+8%); CTV revenue $34.1M (+39%)",
      "Adjusted EBITDA $34.5M (+22%), 34% margin",
      "FY2026 guide reaffirmed: ex-TAC $388–402M, adj. EBITDA $122–132M",
      "$152.9M cash, no long-term debt; buybacks resuming in Q4"
    ],
    catalysts: [
      { event: "Record Q4 / FY2026 results", timing: "Mar 2027 (est.)", impact: "Positive", detail: "Management expects all-time record Q4 ex-TAC and CTV revenue." },
      { event: "Buyback restart", timing: "Second half of Q4 2026", impact: "Positive", detail: "Up to $40M authorised." },
      { event: "V (formerly VIDAA) data deal", timing: "Ongoing", impact: "Positive", detail: "$60M invested for ~6% ownership; exclusive TV data and inventory." }
    ],
    risks: [
      { risk: "Ad market slowdown", scenario: "A weaker economy or tariffs cut ad budgets in 2027.", warningSign: "Q1 2027 guide below seasonal norms.", severity: "Medium" },
      { risk: "Political ad comparison", scenario: "2026 election spending inflates the base, making 2027 growth look weaker.", warningSign: "Slower growth in early 2027.", severity: "Medium" },
      { risk: "Competition", scenario: "The Trade Desk, Amazon and Google squeeze independent platforms.", warningSign: "Falling take rates or customer losses.", severity: "Medium" },
      { risk: "Geopolitical exposure", scenario: "Israel-based operations face disruption from regional conflict.", warningSign: "Operational warnings tied to the Israel–Iran conflict.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 12 Nov 2026",
      summary: "Record third quarter with faster CTV growth and expanding margins. Nine-month EBITDA is slightly down because of earlier investment.",
      metrics: [
        { label: "Revenue", value: "$102.9M", yoy: "+9%", note: "" },
        { label: "Contribution ex-TAC", value: "$100.3M", yoy: "+8%", note: "Record Q3" },
        { label: "CTV revenue", value: "$34.1M", yoy: "+39%", note: "35% of programmatic" },
        { label: "Adjusted EBITDA", value: "$34.5M", yoy: "+22%", note: "34% margin" },
        { label: "Diluted EPS", value: "$0.18", yoy: "vs $0.07", note: "Non-IFRS $0.32" }
      ],
      guidance: "FY2026 (reaffirmed): contribution ex-TAC $388–402M, programmatic revenue $380–393M, adjusted EBITDA $122–132M.",
      balanceSheet: "$152.9M cash, no long-term debt and an undrawn $50M credit facility at 30 Sep 2026. ~31M shares repurchased since 2022."
    },
    valuation: { summary: "A low multiple of EBITDA for a profitable, debt-free company with fast CTV growth, though the shares have already rerated this year.", metrics: [], peers: ["The Trade Desk", "Magnite", "PubMatic", "Viant"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend (returns cash via buybacks).",
    bottomLine: "Record results, strong CTV momentum and a clean balance sheet at a reasonable price. BUY with medium conviction, watching 2027 growth once political ads fade.",
    dataNotes: ["Contribution ex-TAC and adjusted EBITDA are non-IFRS measures defined by the company."],
    sources: [
      { title: "Nexxen IR – Q3 2026 results", url: "https://investors.nexxen.com/news-releases/news-release-details/nexxen-reports-record-third-quarter-2026-financial-results" },
      { title: "StockTitan – Nexxen Q3 2026 release", url: "https://www.stocktitan.net/news/NEXN/nexxen-reports-record-third-quarter-2026-financial-h7devi5e2cdl.html" },
      { title: "Investing.com – Nexxen Q3 2026 slides", url: "https://www.investing.com/news/company-news/nexxen-q3-2026-slides-ctv-revenue-surges-39-ai-agents-take-center-stage-93CH-5022550" }
    ]
  },

  LAES: {
    company: "SEALSQ Corp", sector: "Information Technology · Secure chips & post-quantum cryptography",
    call: "HOLD", conviction: "Low",
    oneLiner: "Swiss-based maker of secure microchips, now launching post-quantum chips (QS7001, QVault TPM).",
    headline: "New 2027 outlook and a Texas Instruments deal, but post-quantum revenue is still early",
    whyThisCall: [
      "On 10 December SEALSQ updated guidance: 2026 revenue of at least $28.5M (+56%, with ~$12M in Q4) and a first 2027 outlook of $45–55M (+58% to +93%). A day earlier it signed long-term licence and development agreements with Texas Instruments. Nine-month revenue was $16.3M (+65%). Note that the new 2026 floor sits at the low end of the earlier $27–36M range.",
      "The company is very cash-rich (about $463M at 30 Sep) thanks to past share sales, but it lost $27.8M in H1 and its share count rose ~17% in H1 2026 alone. Post-quantum chips are still in sampling and certification (Common Criteria and TCG targets in 2027), so 'big' revenue is a 2027+ story. HOLD with low conviction: a funded, speculative play on post-quantum security."
    ],
    keyPoints: [
      "2026 revenue guide: at least $28.5M (+56%); 2027: $45–55M",
      "9M 2026 revenue $16.3M (+65%)",
      "Texas Instruments licence & development agreements (9 Dec 2026)",
      "~$463M cash at 30 Sep 2026; H1 net loss $27.8M"
    ],
    catalysts: [
      { event: "QS7001 certification", timing: "Jan 2027 report; EAL5+ in 2027", impact: "Positive", detail: "Needed before large-volume post-quantum orders." },
      { event: "QuintessenceLabs acquisition", timing: "TBA", impact: "Mixed", detail: "In exclusive talks; not included in 2027 guidance." },
      { event: "FY2026 results", timing: "Mar 2027 (est.)", impact: "Mixed", detail: "Shows whether Q4 hit ~$12M." }
    ],
    risks: [
      { risk: "Dilution", scenario: "Further share sales fund acquisitions and investments.", warningSign: "New offerings or ATM usage.", severity: "High" },
      { risk: "Slow post-quantum adoption", scenario: "Customers delay switching to post-quantum chips.", warningSign: "Few design wins turning into volume orders.", severity: "High" },
      { risk: "Guidance credibility", scenario: "Revenue lands at the low end again, as in 2026.", warningSign: "2027 guide narrowed downward.", severity: "Medium" },
      { risk: "Related-party complexity", scenario: "Deals with parent WISeKey and sister companies blur value.", warningSign: "More cash committed to related entities.", severity: "Medium" }
    ],
    financials: {
      period: "9 months to 30 Sep 2026 (preliminary, reported 15 Oct 2026); guidance updated 10 Dec 2026",
      summary: "Revenue is growing fast from a small base, helped by acquisitions (IC'Alps) and the Quantix Edge project in Spain. Losses remain large relative to sales.",
      metrics: [
        { label: "9M revenue", value: "$16.3M", yoy: "+65%", note: "Preliminary, unaudited" },
        { label: "H1 revenue", value: "$11.2M", yoy: "+131%", note: "" },
        { label: "H1 net loss", value: "$27.8M", yoy: "vs $20.0M", note: "" },
        { label: "Cash & restricted cash", value: "~$463M", yoy: "n/a", note: "At 30 Sep 2026" },
        { label: "Pipeline", value: ">$200M", yoy: "n/a", note: "Through 2029; >$100M post-quantum" }
      ],
      guidance: "FY2026 revenue of at least $28.5M (potentially $30M), Q4 ~$12M; FY2027 revenue $45–55M (target $50M), excluding QuintessenceLabs.",
      balanceSheet: "About $463M of cash and restricted cash at 30 Sep 2026. Share count rose from 191.5M to 223.4M during H1 2026."
    },
    valuation: { summary: "Market value is well above its cash pile, so investors are paying for post-quantum growth that hasn't shown up in revenue yet.", metrics: [], peers: ["Infineon", "NXP", "Arqit", "BTQ Technologies"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "A cash-rich post-quantum pioneer with a fresh TI deal and 2027 growth guidance, but revenue is small and dilution has been heavy. HOLD with low conviction.",
    dataNotes: ["SEALSQ is majority-owned by WISeKey.", "The 9M revenue figure is preliminary and unaudited."],
    sources: [
      { title: "StockTitan – SEALSQ expects FY2026 revenue of at least $28.5M (10 Dec 2026)", url: "https://www.stocktitan.net/news/LAES/sealsq-expects-fy2026-revenue-of-at-least-28-5-million-increasing-by-le9e2hs3mrbn.html" },
      { title: "StockTitan – SEALSQ & Texas Instruments agreements (9 Dec 2026)", url: "https://www.stocktitan.net/news/LAES/sealsq-signs-long-term-purchase-license-and-development-agreements-qergwitr668q.html" },
      { title: "StockTitan – 9M 2026 preliminary revenue", url: "https://www.stocktitan.net/news/LAES/sealsq-corp-announces-9m-2026-preliminary-revenue-of-16-3-million-up-bk78pdl8trv0.html" },
      { title: "StockTitan – H1 2026 results", url: "https://www.stocktitan.net/news/LAES/sealsq-reports-h1-2026-financial-and-operational-results-revenue-f7q2x8qkjueh.html" }
    ]
  },

  NVDA: {
    company: "NVIDIA Corporation", sector: "Information Technology · Semiconductors (AI accelerators)",
    call: "BUY", conviction: "Medium",
    oneLiner: "Designs the GPUs and systems that power most of the world's AI data centres.",
    headline: "Business is booming; the stock crashed on a CEO and governance scandal",
    whyThisCall: [
      "The numbers are extraordinary: Q3 FY2027 revenue more than doubled to $115.8B (+103%), data centre revenue hit $107.6B (+110%), gross margin was ~75% and non-GAAP EPS was $2.68. Q4 is guided to $130B ± 3% with no China data-centre sales assumed. Vera Rubin NVL72 has started shipping, and $227B of buyback authorisation remains.",
      "Yet the stock has fallen ~45% this quarter to about $126, its lowest level of 2026. CEO Jensen Huang resigned in November after reports of an affair with a woman US officials suspect of ties to Chinese intelligence, then was reinstated 11 days later. Since then: three congressional hearings, a late 10-Q with material weaknesses in internal controls, SEC/DOJ/Commerce investigations with possibly material export-rule fines, and a shareholder lawsuit. At roughly 11–12x annualised earnings the business is very cheap, but the governance risk is serious. BUY with medium conviction, sized for headline volatility."
    ],
    keyPoints: [
      "Q3 FY27 revenue $115.8B (+103%); data centre $107.6B (+110%)",
      "Q4 guide $130B ± 3%, excluding China data-centre compute",
      "10-Q filed late (9 Dec) with material weaknesses; SEC, DOJ and Commerce probes",
      "Stock ~$126, down ~45% in Q4 and at its 2026 low"
    ],
    catalysts: [
      { event: "Board investigation outcome", timing: "TBA", impact: "Mixed", detail: "Outside law firm's review of Huang's conduct is ongoing." },
      { event: "Regulator probes / fines", timing: "2027", impact: "Negative", detail: "Export-rule fines could be material, per the 10-Q." },
      { event: "Q4 FY2027 results", timing: "Late Feb 2027 (est.)", impact: "Positive", detail: "Vera Rubin ramp and $130B guide." }
    ],
    risks: [
      { risk: "Leadership & governance", scenario: "Huang leaves again or the board faces forced changes.", warningSign: "Findings from the internal investigation or lawsuit.", severity: "High" },
      { risk: "Legal & regulatory", scenario: "Large export-control fines or sales restrictions.", warningSign: "DOJ or Commerce enforcement action.", severity: "High" },
      { risk: "AI capex slowdown", scenario: "Customers struggle to fund data centres and cut orders.", warningSign: "More projects paused for financing, like Nscale's West Virginia site.", severity: "Medium" },
      { risk: "China", scenario: "China sales stay at zero and rivals fill the gap.", warningSign: "New export restrictions.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 FY2027 (quarter ended 25 Oct 2026), reported 17 Nov 2026",
      summary: "Record revenue and profit, $7.8B above the midpoint of the company's own outlook, driven by hyperscale and AI-cloud demand.",
      metrics: [
        { label: "Revenue", value: "$115.8B", yoy: "+103%", note: "+20% QoQ" },
        { label: "Data centre revenue", value: "$107.6B", yoy: "+110%", note: "Hyperscale $60.1B" },
        { label: "Gross margin (non-GAAP)", value: "74.9%", yoy: "n/a", note: "GAAP 74.8%" },
        { label: "EPS (non-GAAP)", value: "$2.68", yoy: "n/a", note: "GAAP $2.70" },
        { label: "China Hopper shipments", value: "$2.4B", yoy: "n/a", note: "No longer shipping" }
      ],
      guidance: "Q4 FY2027: revenue $130.0B ± 3%, no China data-centre compute assumed; operating expenses ~$11.0B GAAP / $10.7B non-GAAP.",
      balanceSheet: "Board added $150B to the buyback in September; about $227.3B remained authorised at quarter end."
    },
    valuation: { summary: "Roughly 11–12x annualised non-GAAP earnings at ~$126, very cheap for this growth, reflecting a large governance and legal discount.", metrics: [], peers: ["AMD", "Broadcom", "Intel", "Google TPU"] },
    analystView: "Not compiled for this edition.",
    dividend: "Token quarterly dividend ($0.01 per share).",
    bottomLine: "The AI business has never been stronger, but leadership, controls and regulators are now the main risk. BUY with medium conviction and expect sharp swings on news.",
    dataNotes: ["Valuation multiple is an estimate from annualised Q3–Q4 earnings at the 10 Dec 2026 close of $125.57.", "Governance timeline is from news reports (CNBC, TechCrunch, Decrypt/Bloomberg)."],
    sources: [
      { title: "NVIDIA Q3 FY2027 results (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm" },
      { title: "CNBC – Nvidia erases gains from Huang's return (10 Dec 2026)", url: "https://www.cnbc.com/2026/12/10/nvidia-stock-sinks-below-where-it-stood-before-huangs-surprise-comeback.html" },
      { title: "TechCrunch – Nvidia gives back its Huang bump", url: "https://techcrunch.com/2026/12/10/nvidias-stock-gives-back-its-huang-bump-entirely/" },
      { title: "Yahoo Finance – secret China deal and board lawsuit", url: "https://finance.yahoo.com/markets/stocks/articles/nvidia-shares-plunge-secret-china-190209269.html" }
    ]
  },

  AAPL: {
    company: "Apple Inc.", sector: "Information Technology · Consumer hardware & services",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Makes the iPhone, Mac, iPad and wearables, and earns fast-growing fees from the App Store, iCloud and other services.",
    headline: "Record year and a strong iPhone cycle, but margins are about to dip and the stock is priced for it",
    whyThisCall: [
      "Fiscal Q4 2026 (to 26 Sep) revenue rose 12% to $114.5B, with iPhone up ~17% to $57.6B and Mac up ~24%. Services grew ~10% to $31.6B and EPS rose 14% to $2.10. Full-year revenue was a record $479B. Apple expects its biggest quarter ever in December, with revenue up 7–10% despite supply shortages.",
      "The catch: December-quarter gross margin is guided down to 45–46% from 47.9% because of higher memory costs and the cost of running Siri AI, and services growth is slowing to 8–9%. At ~$341 the shares trade near their high at roughly 38x last year's EPS. HOLD: a top-quality business, but the price already reflects the good news, so better entry points may come."
    ],
    keyPoints: [
      "Q4 FY26 revenue $114.5B (+12%); EPS $2.10 (+14%)",
      "iPhone $57.6B (~+17%); Services $31.6B (~+10%)",
      "Dec-quarter guide: revenue +7–10%, gross margin 45–46%",
      "FY2026 revenue record $479B; $28B returned to shareholders in Q4"
    ],
    catalysts: [
      { event: "Q1 FY2027 results", timing: "Late Jan 2027 (est.)", impact: "Mixed", detail: "Record revenue expected; margin dip is the watch point." },
      { event: "Siri AI adoption", timing: "2027", impact: "Positive", detail: "Could drive upgrades, but adds cloud inference costs." },
      { event: "Supply catch-up", timing: "H1 2027", impact: "Positive", detail: "iPhone, Mac and iPad were supply-constrained." }
    ],
    risks: [
      { risk: "Margin pressure", scenario: "Memory prices and AI costs keep gross margin below 46%.", warningSign: "Next guide below 45%.", severity: "Medium" },
      { risk: "Valuation", scenario: "A premium multiple compresses if growth slows after the iPhone cycle.", warningSign: "Revenue growth back to low single digits.", severity: "Medium" },
      { risk: "Services regulation", scenario: "App Store and search-deal rulings cut high-margin income.", warningSign: "Adverse court or EU decisions.", severity: "Medium" },
      { risk: "Tariffs & China", scenario: "New tariffs or China weakness hit sales and costs.", warningSign: "Tariff changes; falling Greater China sales.", severity: "Medium" }
    ],
    financials: {
      period: "Fiscal Q4 2026 (quarter ended 26 Sep 2026), reported 2 Nov 2026",
      summary: "Double-digit growth led by iPhone and Mac, a record Services quarter and strong cash generation.",
      metrics: [
        { label: "Revenue", value: "$114.5B", yoy: "+12%", note: "" },
        { label: "iPhone", value: "$57.6B", yoy: "+17%", note: "" },
        { label: "Services", value: "$31.6B", yoy: "+10%", note: "All-time record" },
        { label: "Mac", value: "$10.8B", yoy: "+24%", note: "" },
        { label: "Gross margin", value: "47.9%", yoy: "vs 47.2%", note: "Incl. ~1pt from tariff refunds" },
        { label: "Diluted EPS", value: "$2.10", yoy: "+14%", note: "" }
      ],
      guidance: "December quarter (Q1 FY27): revenue +7–10% YoY, services +8–9%, gross margin 45–46%, operating expenses $20.4–20.8B.",
      balanceSheet: "About $137B of cash and marketable securities vs ~$80B of debt at 26 Sep 2026. FY2026 buybacks $86.4B."
    },
    valuation: { summary: "About 38x fiscal 2026 EPS of $8.98 at ~$341, a premium multiple near the top of its range.", metrics: [], peers: ["Microsoft", "Alphabet", "Samsung"] },
    analystView: "Not compiled for this edition.",
    dividend: "$0.27 per share quarterly.",
    bottomLine: "Apple is executing well with a strong iPhone and Mac cycle, but margins dip next quarter and the stock is near its high. HOLD.",
    dataNotes: ["Segment growth rates are calculated from the prior-year figures in Apple's release.", "Guidance is from the earnings call (Apple's release contains no outlook)."],
    sources: [
      { title: "Apple Q4 FY2026 results (SEC 8-K Ex. 99.1)", url: "https://www.sec.gov/Archives/edgar/data/0000320193/000032019326000024/a8-kex991q4202609262026.htm" },
      { title: "Apple Newsroom – fourth quarter results", url: "https://www.apple.com/newsroom/2026/11/apple-reports-fourth-quarter-results/" },
      { title: "9to5Mac – Apple forecasts biggest quarter ever", url: "https://9to5mac.com/2026/11/02/apple-forecasts-its-biggest-revenue-quarter-ever-despite-supply-constraints/" }
    ]
  },

  TSLA: {
    company: "Tesla, Inc.", sector: "Consumer Discretionary · EVs, energy storage & autonomy",
    call: "HOLD", conviction: "Low",
    oneLiner: "Makes electric vehicles and Megapack batteries, and is betting its future on robotaxis and Optimus robots.",
    headline: "Flat sales and falling profit; the price rests on robotaxis and robots",
    whyThisCall: [
      "Q3 2026 revenue was flat at $28.05B and net income fell 43% to $787M ($0.22 per share). Automotive revenue slipped 3% and energy storage revenue fell 16%, while services and other jumped 33%. Gross margin improved to 19.6%, but R&D spending rose 69% as Tesla pours money into AI, and operating income more than halved to $718M. Capex doubled to $13.0B over nine months.",
      "The bull case is autonomy: Cybercab robotaxi rides started in Austin in September and the service has logged close to two million unsupervised miles, but reports say wider unsupervised FSD has slipped to 2027. At ~$348 the stock trades at several hundred times earnings, so it depends almost entirely on robotaxi and Optimus succeeding. HOLD with low conviction: the potential is huge, but today's numbers don't support the price."
    ],
    keyPoints: [
      "Q3 revenue $28.05B (flat); net income $787M (−43%)",
      "Gross margin 19.6% (vs 18.0%); R&D +69% to $2.76B",
      "Cybercab robotaxi rides live in Austin since September",
      "$45.4B of cash & investments; 9M capex $13.0B"
    ],
    catalysts: [
      { event: "Robotaxi expansion", timing: "2027", impact: "Positive", detail: "More cities and unsupervised miles would support the autonomy story." },
      { event: "Q4 2026 deliveries & results", timing: "Early Jan / late Jan 2027", impact: "Mixed", detail: "Shows whether car sales and margins hold." },
      { event: "Optimus production", timing: "2027", impact: "Mixed", detail: "Fremont lines are being installed; timelines often slip." }
    ],
    risks: [
      { risk: "Valuation", scenario: "Autonomy timelines slip again and the premium multiple shrinks.", warningSign: "Further delays to unsupervised FSD.", severity: "High" },
      { risk: "Shrinking core profits", scenario: "Car prices, falling regulatory credits and heavy AI spend keep profits falling.", warningSign: "Another quarter of falling operating income.", severity: "High" },
      { risk: "Cash burn", scenario: "Capex keeps rising faster than operating cash flow.", warningSign: "Negative free cash flow in 2027.", severity: "Medium" },
      { risk: "Key-person & regulatory", scenario: "Safety incidents or regulators slow robotaxi rollout.", warningSign: "NHTSA investigations or permit setbacks.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), 10-Q filed Oct 2026",
      summary: "Revenue flat and profit sharply lower as AI and robotaxi spending surged, partly offset by better gross margins and fast-growing services.",
      metrics: [
        { label: "Total revenue", value: "$28.05B", yoy: "flat", note: "" },
        { label: "Automotive revenue", value: "$20.56B", yoy: "−3%", note: "Regulatory credits $113M" },
        { label: "Energy revenue", value: "$2.88B", yoy: "−16%", note: "" },
        { label: "Services & other", value: "$4.61B", yoy: "+33%", note: "" },
        { label: "Gross margin", value: "19.6%", yoy: "vs 18.0%", note: "" },
        { label: "Operating income", value: "$718M", yoy: "−56%", note: "" },
        { label: "Net income", value: "$787M", yoy: "−43%", note: "Diluted EPS $0.22" }
      ],
      guidance: "No numeric guidance. Tesla says it is focused on maximum factory utilisation, with Semi and Megapack 3 production in 2026.",
      balanceSheet: "$45.4B of cash, cash equivalents and short-term investments at 30 Sep 2026. Nine-month operating cash flow $14.9B vs capex $13.0B."
    },
    valuation: { summary: "Several hundred times earnings (9M EPS $0.67). The valuation is a bet on autonomy and robotics, not the car business.", metrics: [], peers: ["BYD", "Waymo (Alphabet)", "Rivian", "Xiaomi"] },
    analystView: "Not compiled for this edition.",
    dividend: "No dividend.",
    bottomLine: "Tesla's profits are falling while it spends heavily on autonomy. The robotaxi progress is real but early. HOLD with low conviction.",
    dataNotes: ["Deliveries (486,532 per reports) and robotaxi mileage come from news coverage of the Q3 update, not the 10-Q.", "Q3 regulatory credits were reduced by a $475M reversal for returned credits."],
    sources: [
      { title: "Tesla Q3 2026 Form 10-Q (SEC)", url: "https://www.sec.gov/Archives/edgar/data/0001318605/000162828026066775/tsla-20260930.htm" },
      { title: "Vested Finance – Tesla Q3 2026: profit, FSD and robotaxi", url: "https://vestedfinance.com/blog/us-stocks/tesla-q3-earnings-2026/" },
      { title: "Technology.org – profit falls, unsupervised FSD to 2027", url: "https://www.technology.org/2026/10/22/tesla-q3-2026-earnings-profit-falls-unsupervised-fsd-2027/" }
    ]
  },

  QBTS: {
    company: "D-Wave Quantum Inc.", sector: "Information Technology · Quantum computing",
    call: "HOLD", conviction: "Low",
    oneLiner: "Builds annealing and gate-model quantum computers, sold as cloud access, systems and consulting services.",
    headline: "Backlog is building fast, but revenue is still tiny and the stock is 70%+ off its high",
    whyThisCall: [
      "D-Wave is one of the few quantum companies with real commercial customers. More than 100 paid it in Q3 2026, about half of them businesses. Q3 revenue rose 21% to $4.5M, bookings for the first nine months jumped 611% to $37.4M, and remaining performance obligations (signed work not yet billed) climbed to $38.3M. The company also signed a definitive agreement for up to $100M of US CHIPS Act funding and expects most of a $20M Florida Atlantic University system sale to land as revenue in Q4.",
      "The problem is scale and cost. Nine-month revenue actually fell 52% because 2025 included a large one-off system sale, and the Q3 net loss was $48.2M against $4.5M of revenue. Cash and investments are still large at $503M, but that's down from $836M after the all-cash Quantum Circuits purchase. A shareholder class action covering February–August 2026 adds noise. HOLD with low conviction: treat it as a small, speculative position, and expect very large swings."
    ],
    keyPoints: [
      "Q3 revenue $4.5M (+21%); 9-month bookings $37.4M (+611%)",
      "Remaining performance obligations $38.3M, about 59% due within 12 months",
      "Cash and investments $503M; Q3 net loss $48.2M",
      "Up to $100M CHIPS Act funding agreement signed",
    ],
    catalysts: [
      { event: "Q4 2026 results (FAU system revenue)", timing: "Feb–Mar 2027 (est.)", impact: "Positive", detail: "Most of the $20M Florida Atlantic University sale is expected in Q4." },
      { event: "Quantum sector sentiment", timing: "Ongoing", impact: "Mixed", detail: "The shares move with IonQ, Rigetti and others on sector headlines." },
      { event: "Securities class action", timing: "2027", impact: "Negative", detail: "Covers buyers from 26 Feb to 25 Aug 2026; the lead-plaintiff deadline is 15 Dec 2026." },
    ],
    risks: [
      { risk: "Revenue lumpiness", scenario: "Big system sales slip between quarters, so revenue and bookings swing sharply.", warningSign: "Q4 revenue well below the FAU-driven expectation.", severity: "High" },
      { risk: "Cash burn & dilution", scenario: "Losses of about $40–50M a quarter plus acquisitions eat into the $503M of cash, leading to more share sales.", warningSign: "New at-the-market offering or convertible notes.", severity: "Medium" },
      { risk: "Litigation", scenario: "The class action alleging the company overstated growth leads to costs or a settlement.", warningSign: "Court rulings or settlement talks.", severity: "Medium" },
      { risk: "Technology race", scenario: "Gate-model rivals (IBM, Google, IonQ, Quantinuum) make annealing less relevant.", warningSign: "Customer wins shift to gate-model competitors.", severity: "Medium" },
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 10 Nov 2026",
      summary: "Revenue grew and the backlog surged, but gross margin fell as lower-margin consulting work grew, and the company is still deeply loss-making.",
      metrics: [
        { label: "Revenue", value: "$4.5M", yoy: "+21%", note: "Beat ~$4.3M estimate" },
        { label: "9-month revenue", value: "$10.4M", yoy: "−52%", note: "2025 had a large system sale" },
        { label: "Q3 bookings", value: "$1.9M", yoy: "−19%", note: "9M bookings $37.4M (+611%)" },
        { label: "Remaining performance obligations", value: "$38.3M", yoy: "+1,221%", note: "~59% due within 12 months" },
        { label: "GAAP gross margin", value: "52.9%", yoy: "vs 71.4%", note: "More services in the mix" },
        { label: "Net loss", value: "$48.2M", yoy: "vs $140.0M loss", note: "$(0.13) per share" },
        { label: "Cash & investments", value: "$503.4M", yoy: "vs $836.2M", note: "After Quantum Circuits purchase" },
      ],
      guidance: "No numeric guidance. Management expects system sales, cloud access (QCaaS), services and partner sales to grow in 2027.",
      balanceSheet: "$503.4M of cash and marketable securities at 30 Sep 2026; spent $252.8M net on Quantum Circuits in January 2026."
    },
    valuation: { summary: "Priced as an option on quantum adoption: a market value in the billions against single-digit millions of quarterly revenue. Zacks flags an elevated forward price-to-sales multiple.", metrics: [], peers: ["IonQ", "Rigetti", "Quantum Computing Inc.", "Pasqal"] },
    analystView: "Mostly Buy-rated: Canaccord $31 (cut from $35), B. Riley $22 (cut from $27), Wedbush Outperform (MarketBeat, Nov–Dec 2026).",
    dividend: "No dividend.",
    bottomLine: "D-Wave has real customers and a growing backlog, but revenue is still tiny relative to its losses and valuation. HOLD with low conviction; size it small.",
    dataNotes: ["Lists on NYSE in some sources and Nasdaq in others; the company's releases say NASDAQ: QBTS."],
    sources: [
      { title: "D-Wave Q3 2026 results (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001907982/000190798226000180/qbts-20261110xexx991.htm" },
      { title: "Quantum Computing Report – D-Wave Q3 2026", url: "https://quantumcomputingreport.com/d-wave-reports-q3-2026-results-revenue-up-21-yoy-rpo-surges-1221-to-38-3m-and-finalizes-100m-chips-act-agreement/" },
      { title: "Quartr – D-Wave Q3 2026 summary", url: "https://quartr.com/events/d-wave-quantum-inc-qbts-q3-2026_F9Huz6r4" },
      { title: "Benzinga – D-Wave mixed Q3", url: "https://www.benzinga.com/node/63087056" },
    ]
  },
  BCRX: {
    company: "BioCryst Pharmaceuticals, Inc.", sector: "Healthcare · Biotech (rare disease, HAE)",
    call: "BUY", conviction: "Low",
    oneLiner: "Sells ORLADEYO, a daily pill that prevents hereditary angioedema (HAE) swelling attacks, and develops navenibart.",
    headline: "Profitable and cheap at ~$7, but a strong oral rival is coming and navenibart is a 2027 story",
    whyThisCall: [
      "BioCryst is no longer a cash-burning biotech. Q3 2026 revenue rose 13% to $180.3M (+24% excluding the European business it sold in Oct 2025), ORLADEYO brought in $174.8M, and the company made a $53.3M GAAP operating profit ($86.5M non-GAAP) and $37.9M of net income ($0.14 per diluted share, versus a ~$0.10–0.12 consensus). Management raised 2026 total revenue guidance for the second quarter in a row to $715–730M and cut its expense guidance again. One caveat: part of Q3's ORLADEYO strength came from a one-time stock build at CareMed, its new sole specialty pharmacy, which is why the ORLADEYO guide stayed at $625–645M.",
      "The stock has been de-rated, not the business. Shares fell more than 20% in five sessions in September after Pharvaris showed its once-daily pill deucrictibant cut HAE attacks by 83% in Phase 3 (filing planned H1 2027), a direct threat to ORLADEYO as the only oral preventive. RBC downgraded to Sector Perform ($11). At ~$7 the market value is roughly $1.8–1.9B, about 2.6× 2026 revenue. Upside comes from navenibart (acquired with Astria in Jan 2026; Phase 2 cut attacks ~90–92% with dosing every 3 or 6 months), whose pivotal ALPHA-ORBIT results are due Q3 2027. The 16 Dec BCX17725 Netherton syndrome data was positive but small (9 patients), and the stock slipped on it. BUY with low conviction: good value with real profits, but the next two years are a race between ORLADEYO's slowdown and navenibart's arrival."
    ],
    keyPoints: [
      "Q3 revenue $180.3M (+13%; +24% ex-Europe); ORLADEYO $174.8M",
      "GAAP operating profit $53.3M; net income $37.9M ($0.14/diluted share)",
      "2026 guide raised to $715–730M total; ORLADEYO $625–645M unchanged",
      "Navenibart pivotal readout Q3 2027; Pharvaris oral rival files H1 2027",
      "Cash $375M vs ~$396M term loan + ~$422M royalty financing"
    ],
    catalysts: [
      { event: "Q4 & full-year 2026 results + 2027 guidance", timing: "Late Feb 2027 (est.)", impact: "Mixed", detail: "The first 2027 ORLADEYO guide shows how much growth is left once the CareMed stock build unwinds." },
      { event: "Pharvaris deucrictibant filing", timing: "H1 2027", impact: "Negative", detail: "A once-daily oral preventive with 83% attack reduction would compete head-on with ORLADEYO." },
      { event: "Birmingham closure savings", timing: "2027", impact: "Positive", detail: "Shutting internal discovery saves an expected $30–35M a year for ~$10M of cash costs." },
      { event: "ORLADEYO pellets (kids and ages 12+)", timing: "Ongoing", impact: "Positive", detail: "Pellets for ages 2–11 launched in August; 150 mg pellets for 12+ approved in October." },
      { event: "Navenibart ALPHA-ORBIT top-line (6- and 12-month)", timing: "Q3 2027", impact: "Mixed", detail: "The key binary event: strong data could support a filing and a second HAE franchise." },
      { event: "BCX17725 (Netherton syndrome) program update", timing: "H2 2027", impact: "Positive", detail: "Enrolment is being expanded to optimise the dose after positive but small early data." }
    ],
    risks: [
      { risk: "Oral competition", scenario: "Deucrictibant launches in 2027–28 with stronger attack reduction and takes new patients and switches from ORLADEYO.", warningSign: "ORLADEYO new-patient starts or 2027 guidance pointing to flat or falling sales.", severity: "High" },
      { risk: "Navenibart disappointment", scenario: "Phase 3 attack reduction or safety falls short of Phase 2 or of long-acting rivals such as Takhzyro and garadacimab.", warningSign: "Delays to the Q3 2027 readout or weaker-than-90% efficacy.", severity: "High" },
      { risk: "Leverage", scenario: "A ~$396M term loan and ~$422M royalty obligation against $375M cash limit flexibility if profits shrink.", warningSign: "Falling operating profit or new financing on worse terms.", severity: "Medium" },
      { risk: "Lower-quality beats", scenario: "Pharmacy inventory moves flatter one quarter and hurt the next.", warningSign: "A Q4 or Q1 ORLADEYO dip blamed on inventory drawdown.", severity: "Medium" },
      { risk: "Pricing and payers", scenario: "US drug-pricing pressure or tougher payer terms squeeze ORLADEYO's net price.", warningSign: "Rising gross-to-net discounts in quarterly results.", severity: "Low" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 4 Nov 2026",
      summary: "Solidly profitable on a recurring rare-disease product. Total revenue beat consensus by ~9% and net income more than tripled year on year. The nine-month GAAP result is still a loss because of a one-time $697.8M charge for navenibart's acquired R&D in Q1.",
      metrics: [
        { label: "Total revenue", value: "$180.3M", yoy: "+13%", note: "+24% excluding European revenue (business sold Oct 2025)" },
        { label: "ORLADEYO revenue", value: "$174.8M", yoy: "+10% (+20% comparable)", note: "Includes a one-time CareMed inventory build" },
        { label: "Operating profit", value: "$53.3M GAAP / $86.5M non-GAAP", yoy: "n/a", note: "" },
        { label: "Net income", value: "$37.9M", yoy: "more than tripled", note: "$0.14 per diluted share; consensus ~$0.10–0.12" },
        { label: "R&D (GAAP)", value: "$58.2M", yoy: "n/a", note: "Navenibart Phase 3 up; discovery programs cut" },
        { label: "SG&A (GAAP)", value: "$67.2M", yoy: "n/a", note: "" },
        { label: "Cash & investments", value: "$375.0M", yoy: "n/a", note: "At 30 Sep 2026" }
      ],
      guidance: "FY2026: total revenue $715–730M (raised from $690–715M), ORLADEYO revenue $625–645M (unchanged), non-GAAP operating expenses $415–425M (cut from $420–440M).",
      balanceSheet: "$375.0M of cash and investments against a $395.6M secured term loan (taken on for the Astria deal) and a $421.7M royalty financing obligation (down from $465.7M). Stockholders' deficit of $397.4M."
    },
    valuation: { summary: "Around $1.8–1.9B market value (~$2.2–2.3B enterprise value) against $715–730M of 2026 revenue: roughly 3× EV/sales and single-digit multiples of annualised non-GAAP profit. Cheap for a profitable rare-disease company, which reflects the market's worry about oral competition.", metrics: [{ label: "Market cap", value: "~$1.85B", context: "At ~$7.1–7.5 (early–mid Dec 2026)" }, { label: "EV / 2026 sales", value: "~3×", context: "Using guidance midpoint" }, { label: "52-week range", value: "~$6.2–11.3", context: "Massive / Yahoo, Dec 2026" }], peers: ["Pharvaris", "KalVista", "Ionis", "Takeda (Takhzyro)", "CSL (garadacimab)"] },
    analystView: "Mostly Buy. Median target ~$17 across 11 analysts (early Dec 2026). RBC is the main sceptic: Sector Perform, $11 (Sep 2026). Other targets range from Needham $16 and Evercore $17 to Wedbush $21 and H.C. Wainwright $32.",
    dividend: "No dividend.",
    bottomLine: "A rare profitable small-cap biotech trading at a low multiple because investors fear a better pill is coming. BUY with low conviction for patient holders: watch the 2027 ORLADEYO guide and the Q3 2027 navenibart readout, and keep the position small.",
    dataNotes: [
      "Year-on-year ORLADEYO growth is distorted by the October 2025 sale of the European business; the company's comparable figure excludes Europe.",
      "Market value and price range are approximate from early to mid December 2026; live price data on the card is the up-to-date figure."
    ],
    sources: [
      { title: "BioCryst Q3 2026 results (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0000882796/000117184326007097/exh_991.htm" },
      { title: "Earnings Whispers – BCRX beat and guidance raise", url: "https://www.earningswhispers.com/epsdetails/BCRX/202609" },
      { title: "Earnings Whispers – one-time CareMed inventory build", url: "https://finviz.com/news/415646/biocryst-beats-on-orladeyo-strength-but-a-one-time-pharmacy-inventory-build-explains-why-product-guidance-stayed-put" },
      { title: "BioCryst – BCX17725 early Netherton data (16 Dec)", url: "https://finviz.com/news/434077/biocryst-reports-positive-early-clinical-data-from-ongoing-study-of-bcx17725-in-people-living-with-netherton-syndrome" },
      { title: "Stocktwits – RBC downgrade after Pharvaris Phase 3", url: "https://stocktwits.com/news-articles/markets/equity/bcrx-stock-heads-for-fifth-straight-day-in-the-red-rbc-capital-says-bio-cryst-faces-a-challenging-near-term-outlook/cZtaLEXRJ67" },
      { title: "Clearank – BCRX analyst median target (Dec 2026)", url: "https://clearank.com/stock/biocryst-bcrx/" }
    ]
  },
  GLW: {
    updatedAt: "2026-12-21T21:00:00.000Z",
    company: "Corning Incorporated", sector: "Information Technology · Optical fiber & specialty glass",
    call: "BUY", conviction: "Medium",
    oneLiner: "Makes the optical fiber and cable that links AI data centres, plus specialty glass for phones, TVs and cars.",
    headline: "AI fiber sales are booming, but the shares are ~59% below their peak; add in stages",
    whyThisCall: [
      "Corning's results are strong and getting stronger. Q3 2026 core sales rose 19% to $5.08B and core EPS rose 36% to $0.91, ahead of its own guidance. The engine is Optical Communications, the fiber and cable business: sales jumped 44% to $2.38B, profit rose 80% and sales for generative-AI networks roughly doubled. Management expects more of the same in Q4, with core EPS of $0.96–1.00 against the $0.93 analysts expected at the time.",
      "The share price tells a different story. It nearly tripled to a record $255.69 on 29 June, then lost most of that gain as investors questioned how long AI spending can last. The biggest drops came with little change in the business: a 13% fall on 5 November followed fears of limits on data-centre construction, not company news. The valuation has reset from about 95× adjusted earnings to around 32×, or roughly 22–27× forward estimates.",
      "The weak spot is dependence on one engine. Optical drove about 90% of Q3's sales growth, while profit in the other businesses fell overall. Long-term deals with Amazon, Meta, Verizon and AT&T help, and customers share some of the cost of new capacity, but they won't fully protect sales if data-centre plans are cut. BUY with medium conviction. The trend is still down, so spread purchases out rather than buying all at once."
    ],
    keyPoints: [
      "Q3 core sales $5.08B (+19%); core EPS $0.91 (+36%)",
      "Optical sales +44% to $2.38B; Gen AI products roughly doubled",
      "Q4 guide: core sales $5.2–5.3B, core EPS $0.96–1.00",
      "~59% below its $271.78 high and under its 50- and 200-day averages",
      "Very sensitive to AI sentiment: beta ~3, 60-day volatility ~80%"
    ],
    catalysts: [
      { event: "Q4 2026 results and 2027 outlook", timing: "Late Jan 2027 (est.)", impact: "Mixed", detail: "Needs optical growth to stay strong; 2027 estimates imply about a third more earnings." },
      { event: "More long-term customer deals", timing: "Ongoing", impact: "Positive", detail: "Four multibillion-dollar agreements were signed in Q3, including Verizon and AT&T." },
      { event: "Fiber built into data-centre hardware", timing: "2028 onwards", impact: "Positive", detail: "Jefferies expects the next step in optical growth to scale from 2028." },
      { event: "Springboard plan", timing: "By end of 2030", impact: "Positive", detail: "Targets doubling the yearly sales run rate from $20B to $40B, including $3B+ from Solar." }
    ],
    risks: [
      { risk: "AI spending slowdown", scenario: "A few very large customers cut or delay data-centre building.", warningSign: "Lower capital-spending plans from big cloud companies in January.", severity: "High" },
      { risk: "Reliance on Optical", scenario: "Fiber growth cools while the glass and solar businesses stay weak.", warningSign: "Optical sales growth falling below 30%.", severity: "High" },
      { risk: "Limits on data centres", scenario: "States or federal rules restrict new data-centre construction.", warningSign: "New moratoriums or tougher power rules.", severity: "Medium" },
      { risk: "High expectations", scenario: "Growth is good but not good enough, as in July when a slightly slower forecast sent the shares down 12% in a day.", warningSign: "Guidance showing slower sales growth.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 2026 (quarter ended 30 Sep 2026), reported 27 Oct 2026",
      summary: "Strong growth and wider margins, almost entirely thanks to Optical. Glass profit fell, and Solar and Life Sciences lost money.",
      metrics: [
        { label: "Core sales", value: "$5.08B", yoy: "+19%", note: "GAAP sales $4.86B (+18%)" },
        { label: "Core EPS", value: "$0.91", yoy: "+36%", note: "GAAP EPS $0.78 (+56%)" },
        { label: "Core operating margin", value: "22.7%", yoy: "+310 bp", note: "GAAP 18.8%" },
        { label: "Optical Communications", value: "$2.38B", yoy: "+44%", note: "Net income $532M (+80%)" },
        { label: "Glass Innovations", value: "$1.51B", yoy: "−3%", note: "Net income $328M (−10%)" },
        { label: "Automotive", value: "$470M", yoy: "+4%", note: "" },
        { label: "Solar", value: "$436M", yoy: "+37%", note: "Net loss $7M" },
        { label: "Adjusted free cash flow", value: "$661M", yoy: "n/a", note: "$2.27B over nine months" }
      ],
      guidance: "Q4 2026: core sales $5.2–5.3B (about +19%) and core EPS $0.96–1.00 (about +36%).",
      balanceSheet: "Operating cash flow was $1.06B in Q3. One customer also paid a $1B deposit in Q2 towards new capacity. Cash and debt figures were not compiled for this edition."
    },
    valuation: {
      summary: "Much cheaper than in June, but not cheap. The price still assumes earnings keep growing quickly through 2027.",
      metrics: [
        { label: "Forward P/E", value: "~22–27×", context: "Varies by source and the year used" },
        { label: "Trailing P/E (adjusted)", value: "~32×", context: "Down from ~95× at the June record" },
        { label: "Market cap", value: "~$96B", context: "At $111.62 (18 Dec 2026)" }
      ],
      peers: ["Amphenol", "Coherent", "Lumentum", "Ciena"]
    },
    analystView: "Consensus Buy: 15 Buy, 4 Hold, no Sell, with an average target of $169.94. Individual views vary widely: UBS Buy $192, Jefferies Buy $134, Barclays Equal Weight $132, Bernstein Market Perform $120. Motley Fool (16 Dec) says not yet a buy.",
    dividend: "Pays a quarterly dividend, yielding about 1.0%.",
    bottomLine: "A profitable supplier at the centre of the AI build-out, at less than half its peak price. BUY with medium conviction, in stages, and expect big swings.",
    dataNotes: [
      "Core figures are Corning's own adjusted (non-GAAP) numbers.",
      "Levels use the close of 18 Dec 2026. The shares closed at $110.74 on 21 Dec."
    ],
    news: [
      { date: "21 Dec", text: "Closed at $110.74, down 0.8%, after trading as low as ~$109." },
      { date: "18 Dec", text: "Closed at $111.62, up 9.6% on the week." },
      { date: "1 Dec", text: "Jumped about 9% after news of expanded US optical manufacturing with NVIDIA." },
      { date: "11 Nov", text: "Jefferies started coverage at Buy with a $134 target, pointing to a global fiber shortage." },
      { date: "5 Nov", text: "Fell 13% in a wider tech sell-off on worries about limits on data-centre construction." },
      { date: "27 Oct", text: "Beat its Q3 guidance and forecast ~36% core EPS growth for Q4." }
    ],
    exitPlan: {
      asOf: "Close 18 Dec 2026 ($111.62)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "95% / 80%", note: "Annualised; high for a company this size" },
        { label: "ATR (14-day)", value: "$6.69 (6.0%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "2.96", note: "Tends to move ~3× the market" },
        { label: "Implied vol", value: "n/a", note: "Not looked up for this edition; historical volatility used instead" },
        { label: "Expected 1-month move", value: "±$26 (±23%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−63.1%", note: "Peak-to-trough over the past year" }
      ],
      levels: [
        { action: "Trim 1/3", level: "$132–134", why: "The Barclays ($132) and Jefferies ($134) targets." },
        { action: "Trim 1/3", level: "~$153", why: "The 200-day average ($153.41)." },
        { action: "Trailing stop on the rest", level: "~$102", why: "3× ATR below the 20-day high of $122.20." },
        { action: "Exit trigger", level: "Close < $92.8", why: "The 60-day low. A break would mean the recovery has failed." }
      ],
      notes: [
        "First hurdle: $117.5–122, where the 50-day average and the 20-day high sit. A close above it would improve the short-term picture.",
        "It tends to fall with NVDA and other AI names, so count them together when judging how much AI you own.",
        "Position sizing: cap the position so that a stop-out costs no more than 1–2% of your portfolio."
      ]
    },
    sources: [
      { title: "Corning – Q3 2026 results", url: "https://investor.corning.com/news-and-events/news/news-details/2026/Corning-Delivers-Outstanding-Third-Quarter-Results1/default.aspx" },
      { title: "Motley Fool – Is Corning a buy? (16 Dec)", url: "https://www.fool.com/investing/2026/12/16/is-corning-stock-a-buy-after-giving-back-nearly-all-of-its-2026-rally/" },
      { title: "StockAnalysis – GLW targets and ratings", url: "https://stockanalysis.com/stocks/glw/" },
      { title: "Yahoo Finance – Jefferies starts GLW at Buy", url: "https://finance.yahoo.com/markets/stocks/articles/glw-stock-could-ride-ai-121214949.html" },
      { title: "TradingKey – GLW up 9% on 1 Dec (NVIDIA)", url: "https://www.tradingkey.com/news/market-movers/262330227-market-movers-glw-20261201" }
    ]
  },
  CRM: {
    updatedAt: "2026-12-21T21:35:00.000Z",
    company: "Salesforce, Inc.", sector: "Information Technology · Business software (CRM)",
    call: "HOLD", conviction: "Medium",
    oneLiner: "Sells the software companies use to manage sales, service and marketing, and now AI agents (Agentforce).",
    headline: "Cheap and oversold at ~$155, but growth guidance is slowing and analysts are still cutting targets",
    whyThisCall: [
      "The latest quarter looked good. Fiscal Q3 2027 revenue rose 13% to $11.63B, adjusted EPS rose 27% to $4.14 and the full-year sales guide went up. The outlook is what hurt the shares. cRPO, the contracted sales due over the next 12 months, is guided to grow about 10% in Q4 after 15% in Q3, and the Q4 revenue guide of $12.14–12.29B fell short of the ~$12.34B expected. The CFO says 4 points of that slowdown come from the Informatica deal passing its first anniversary, plus the timing of renewals.",
      "The stock looks very cheap: about 9× this year's adjusted EPS guide of $17.31–17.33. But that figure flatters it. Gains on investments added $3.47 in the first nine months. Without them the multiple is closer to 11×, which is still low for a company growing around 10%. The market's worry is that AI will shrink demand for traditional software, and KeyBanc downgraded the stock to Underweight for that reason.",
      "There is also less financial cushion than before. Salesforce finished a $25B accelerated buyback that helped cut its share count by about 14%, and it now carries $39.3B of long-term debt against $7.3B of cash and securities. HOLD with medium conviction: the price is attractive, but the shares are still falling and targets are still being cut. We'd turn more positive if cRPO growth holds at 10% or better in the next results, or if the price starts closing above its 20-day average (~$177)."
    ],
    keyPoints: [
      "Q3 revenue $11.63B (+13%); adjusted EPS $4.14 (+27%), including $0.47 of investment gains",
      "Q4 cRPO growth guided to ~10%, down from 15%",
      "~9× adjusted earnings, or ~11× without investment gains",
      "RSI ~23: deeply oversold, but no base has formed yet",
      "Down ~41% in a year; the 52-week low is $146.32"
    ],
    catalysts: [
      { event: "Q4 FY27 results and FY28 outlook", timing: "Late Feb 2027 (est.)", impact: "Mixed", detail: "The key test: does cRPO hold at ~10%, and does management's promised FY28 acceleration show up in guidance?" },
      { event: "Agentforce and AI upgrades", timing: "Ongoing", impact: "Positive", detail: "Data 360, Platform and Other revenue grew 26% in constant currency." },
      { event: "Integrating acquisitions", timing: "2027", impact: "Mixed", detail: "Several deals are closing at once, including Fin, Contentful and Braze. They add growth but also complexity." },
      { event: "FY2030 target", timing: "Long term", impact: "Positive", detail: "Management reaffirmed its $63B revenue goal." }
    ],
    risks: [
      { risk: "AI disrupts software", scenario: "Customers need fewer seats, or build their own tools with AI.", warningSign: "Management stops describing seat numbers as stable, or cRPO growth drops below 9%.", severity: "High" },
      { risk: "Growth keeps slowing", scenario: "Core growth settles in single digits once acquisitions are stripped out.", warningSign: "FY28 revenue guidance below ~9–10%.", severity: "High" },
      { risk: "Debt and deal-making", scenario: "$39.3B of debt plus more acquisitions limit future buybacks.", warningSign: "New large deals or a cut to cash-flow guidance.", severity: "Medium" },
      { risk: "Lower-quality earnings", scenario: "Investment gains fade and adjusted EPS falls short.", warningSign: "A larger share of EPS coming from investments.", severity: "Medium" }
    ],
    financials: {
      period: "Q3 FY2027 (quarter ended 31 Oct 2026), reported 2 Dec 2026",
      summary: "Record revenue and wide margins, but free cash flow fell by a third in the quarter and part of the EPS beat came from investment gains.",
      metrics: [
        { label: "Revenue", value: "$11.63B", yoy: "+13%", note: "Includes $454M from Informatica" },
        { label: "Adjusted EPS", value: "$4.14", yoy: "+27%", note: "GAAP $2.47 (+13%)" },
        { label: "Operating margin", value: "36.4% adjusted", yoy: "n/a", note: "GAAP 22.8%" },
        { label: "cRPO", value: "$33.6B", yoy: "+14%", note: "+15% in constant currency" },
        { label: "Total RPO", value: "$65.3B", yoy: "+10%", note: "" },
        { label: "Free cash flow", value: "$1.47B", yoy: "−33%", note: "Full-year growth still guided at ~4–5%" }
      ],
      guidance: "Q4 FY27: revenue $12.14–12.29B (+8–10%), adjusted EPS $3.39–3.41, cRPO growth ~10% in constant currency. FY27: revenue $46.25–46.40B, adjusted EPS $17.31–17.33.",
      balanceSheet: "$6.6B of cash plus $0.7B of securities, against $39.3B of long-term debt. $27.3B was spent on buybacks in the first nine months."
    },
    valuation: {
      summary: "A low multiple for a large, profitable software company. It reflects doubt about long-term demand rather than current profits.",
      metrics: [
        { label: "P/E (FY27 guide)", value: "~9×", context: "$155.35 ÷ $17.32" },
        { label: "P/E without investment gains", value: "~11×", context: "Removes $3.47 of nine-month gains" }
      ],
      peers: ["Microsoft", "ServiceNow", "HubSpot", "Adobe"]
    },
    analystView: "Average target is about $245 (Buy), but recent moves are much lower: Morgan Stanley Equal Weight $185, Wells Fargo Equal Weight $170, KeyBanc Underweight $145. Bulls include Needham at $250 and Truist at $240. The average probably still includes older targets.",
    dividend: "Pays a quarterly dividend ($366M in total in Q3).",
    bottomLine: "Strong profits at a low price, with real doubts about growth. HOLD with medium conviction and wait for the shares or the outlook to stabilise.",
    dataNotes: ["Adjusted figures are Salesforce's own non-GAAP numbers.", "The ~11× multiple is our estimate and removes only the first nine months of investment gains."],
    news: [
      { date: "21 Dec", text: "Closed at $155.35, down about 1.5%." },
      { date: "18 Dec", text: "Wells Fargo cut its target to $170 from $200 (Equal Weight)." },
      { date: "17 Dec", text: "Morgan Stanley cut its target to $185 from $235 (Equal Weight)." },
      { date: "Mid-Dec", text: "KeyBanc downgraded the stock to Underweight with a $145 target." },
      { date: "2 Dec", text: "Beat on Q3 but guided to slower cRPO growth; the shares fell about 11% after hours from $192.37." }
    ],
    exitPlan: {
      asOf: "Close 21 Dec 2026 ($155.35)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "39% / 40%", note: "Annualised; below its 1-year ~48%" },
        { label: "ATR (14-day)", value: "$7.50 (4.8%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "0.45", note: "Low because it has been falling on its own news, not because it's safe" },
        { label: "Implied vol", value: "n/a", note: "Not looked up for this edition; historical volatility used instead" },
        { label: "Expected 1-month move", value: "±$18 (±11%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−43.6%", note: "Peak-to-trough over the past year" }
      ],
      levels: [
        { action: "Trim on a rebound", level: "$170–177", why: "Wells Fargo's target ($170) up to the 20-day average ($177.23)." },
        { action: "Second trim", level: "$196–200", why: "The 200-day average ($196.40) and the 20-day high ($200.39)." },
        { action: "Early warning", level: "Close < $153.5", why: "The 60-day low." },
        { action: "Exit trigger", level: "Close < ~$146", why: "The 52-week low of $146.32." }
      ],
      notes: ["Oversold stocks can bounce sharply, but they can also stay oversold for weeks.", "Position sizing: cap the position so that a stop-out costs no more than 1–2% of your portfolio."]
    },
    sources: [
      { title: "Salesforce – Q3 FY27 results (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm" },
      { title: "Longbridge – Q3 call: cRPO slowdown explained", url: "https://longbridge.com/en/news/307550310" },
      { title: "Yahoo Finance – KeyBanc downgrade", url: "https://finance.yahoo.com/markets/stocks/articles/1-analyst-sees-tough-2027-151758765.html" },
      { title: "Defense World – Morgan Stanley target cut", url: "https://www.defenseworld.net/2026/12/19/salesforce-nysecrm-stock-price-target-cut-by-morgan-stanley.html" },
      { title: "StockAnalysis – CRM consensus", url: "https://stockanalysis.com/stocks/crm/" }
    ]
  },
  PANW: {
    updatedAt: "2026-12-21T21:35:00.000Z",
    company: "Palo Alto Networks, Inc.", sector: "Information Technology · Cybersecurity",
    call: "HOLD", conviction: "Medium",
    oneLiner: "One of the largest pure cybersecurity companies: firewalls, cloud, identity and AI-driven security operations.",
    headline: "Superb growth and a near-record price: great company, but ~115× earnings leaves no room for error",
    whyThisCall: [
      "The business is accelerating. Fiscal Q1 2027 revenue rose 39% to $3.44B, recurring revenue from its newer products (NGS ARR) rose 66% to $9.73B and contracted future sales (RPO) rose 35% to $21.0B. It raised its full-year guide. Customers keep moving more of their security onto its platform: it added a record ~170 'platformized' customers, and AI is creating demand for new protection.",
      "Part of that growth was bought. CyberArk (now Idira) and Chronosphere lift the headline numbers. On a like-for-like basis Idira grew 23% and Cortex 40%: still strong, but not 66%. As those deals pass their anniversaries, full-year NGS ARR growth is guided to slow to 26–27%. Another $4.5B all-share purchase, Applied Compute, is due to close in fiscal Q3 and may trim operating margins by up to 1 point this year and 2 points next year.",
      "The problem is price. At $493 the shares trade at about 115× this year's adjusted EPS guide, after rising ~160% in a year and ~36% in a month. The average analyst target of about $420 is below the current price, although the newest ones run from $525 to $560. HOLD with medium conviction: holders can let it run with a trailing stop, while new buyers should wait for a pullback towards the 20-day average (~$430)."
    ],
    keyPoints: [
      "Q1 revenue $3.44B (+39%); NGS ARR $9.73B (+66%, helped by acquisitions)",
      "FY27 guide: revenue $14.52–14.57B, adjusted EPS $4.26–4.30",
      "~115× this year's adjusted earnings",
      "Just below its $503.50 record; RSI ~71 (overbought)",
      "Average target ~$420 is below the price; BofA is highest of the recent ones at $560"
    ],
    catalysts: [
      { event: "Q2 FY27 results", timing: "Feb 2027 (est.)", impact: "Mixed", detail: "Guide: NGS ARR $10.20–10.22B and revenue $3.53–3.55B. At this price, a simple beat may not be enough." },
      { event: "Applied Compute deal closes", timing: "Fiscal Q3 2027 (Feb–Apr)", impact: "Mixed", detail: "$4.5B in shares. Adds an AI business but lowers margins for about two years." },
      { event: "AI security demand", timing: "Ongoing", impact: "Positive", detail: "Prisma AIRS has reached nearly $170M of ARR with more than 1,000 customers." },
      { event: "Post-quantum encryption upgrades", timing: "2027 onwards", impact: "Positive", detail: "The US NSA's December advisory urges a move to post-quantum encryption, which could support security spending." }
    ],
    risks: [
      { risk: "Valuation shock", scenario: "Growth stays good but not perfect, and the multiple falls quickly.", warningSign: "A close below the 20-day average (~$430).", severity: "High" },
      { risk: "Slower underlying growth", scenario: "Acquired growth fades and organic growth disappoints.", warningSign: "Like-for-like growth in Cortex or Idira slowing.", severity: "High" },
      { risk: "Deal overload", scenario: "Absorbing CyberArk, Chronosphere and Applied Compute at once causes mistakes or margin pressure.", warningSign: "Adjusted operating margin guided well below 29%.", severity: "Medium" },
      { risk: "Demand pulled forward", scenario: "Hardware orders were placed early and fall back later.", warningSign: "Product revenue dropping quarter on quarter.", severity: "Medium" }
    ],
    financials: {
      period: "Q1 FY2027 (quarter ended 31 Oct 2026), reported 18 Nov 2026",
      summary: "Record growth and very strong cash flow. GAAP operating profit is thin (about 3% of sales) because of acquisition and share-based pay costs.",
      metrics: [
        { label: "Revenue", value: "$3.44B", yoy: "+39%", note: "Includes acquired businesses" },
        { label: "NGS ARR", value: "$9.73B", yoy: "+66%", note: "Includes acquired businesses" },
        { label: "RPO", value: "$21.0B", yoy: "+35%", note: "" },
        { label: "Adjusted EPS", value: "$1.05", yoy: "+13%", note: "GAAP $0.57" },
        { label: "Operating income", value: "$1.06B adjusted", yoy: "+42%", note: "GAAP $96M, down from $309M" },
        { label: "Adjusted free cash flow", value: "$1.94B", yoy: "up from $1.7B", note: "56% of revenue in a seasonally strong quarter" }
      ],
      guidance: "FY27: NGS ARR $11.475–11.525B (+26–27%), revenue $14.52–14.57B (+26–27%), adjusted EPS $4.26–4.30, adjusted free cash flow margin 38%. Excludes Applied Compute.",
      balanceSheet: "About $3.1B of cash and short-term investments plus $6.1B of long-term investments, against $1.9B of convertible notes."
    },
    valuation: {
      summary: "Priced for years of near-perfect delivery. Adjusted EPS grew 13% last quarter, far slower than sales, because of new shares and deal costs.",
      metrics: [
        { label: "P/E (FY27 guide)", value: "~115×", context: "$493.26 ÷ $4.28" },
        { label: "Market value / FY27 sales", value: "~28×", context: "~$415B on ~840M shares; our estimate" }
      ],
      peers: ["CrowdStrike", "Fortinet", "Zscaler", "Cloudflare"]
    },
    analystView: "MarketBeat: 1 Strong Buy, 42 Buy, 8 Hold; average target about $418–421. Newest targets: BofA Buy $560, Wells Fargo Overweight $540, Citizens Outperform $525. Bernstein is more cautious at $368 (Market Perform).",
    dividend: "No dividend.",
    bottomLine: "Probably the strongest security platform, at a price that already says so. HOLD with medium conviction: keep a trailing stop, and wait for a pullback before buying.",
    dataNotes: ["Growth rates include CyberArk and Chronosphere; the company didn't give one overall organic growth figure.", "Adjusted figures are the company's own non-GAAP numbers."],
    news: [
      { date: "21 Dec", text: "Closed at $493.26, close to its $503.50 record. Citizens raised its target to $525 from $415." },
      { date: "18 Dec", text: "BofA resumed coverage at Buy with a $560 target; Wells Fargo raised its target to $540." },
      { date: "18 Nov", text: "Beat every Q1 guidance measure, raised its full-year outlook and announced the $4.5B Applied Compute deal." }
    ],
    exitPlan: {
      asOf: "Close 21 Dec 2026 ($493.26)",
      metrics: [
        { label: "Historical vol (20d / 60d)", value: "65% / 66%", note: "Annualised; above its 1-year ~55%" },
        { label: "ATR (14-day)", value: "$25 (5.1%)", note: "Typical daily range" },
        { label: "Beta vs S&P 500", value: "1.21", note: "Moves a little more than the market" },
        { label: "Implied vol", value: "n/a", note: "Not looked up for this edition; historical volatility used instead" },
        { label: "Expected 1-month move", value: "±$93 (±19%)", note: "Estimated from 60-day HV" },
        { label: "Max drawdown (1y)", value: "−26.9%", note: "Peak-to-trough over the past year" }
      ],
      levels: [
        { action: "Trim 1/3", level: "$525–540", why: "The Citizens and Wells Fargo targets." },
        { action: "Trim 1/3", level: "~$560", why: "BofA's target, the highest of the recent ones." },
        { action: "Trailing stop on the rest", level: "~$428", why: "3× ATR below the $503.50 high, next to the 20-day average ($429.84). Raise it as new highs print." },
        { action: "Exit trigger", level: "Close < ~$383", why: "The 50-day average ($383.47). Losing it would end the uptrend." }
      ],
      notes: ["The stop is ~13% below the price, which is normal for a stock moving this fast.", "Position sizing: cap the position so that a stop-out costs no more than 1–2% of your portfolio."]
    },
    sources: [
      { title: "Palo Alto Networks – Q1 FY27 results", url: "https://investors.paloaltonetworks.com/news-releases/news-release-details/palo-alto-networks-reports-fiscal-first-quarter-2027-financial" },
      { title: "StockAnalysis – Q1 FY27 call transcript", url: "https://stockanalysis.com/stocks/panw/transcripts/742340-q1-2027/" },
      { title: "GuruFocus – Citizens raises target to $525", url: "https://www.gurufocus.com/news/9265962/panw-maintained-by-citizens-pt-raised-to-525" },
      { title: "Defense World – BofA coverage, $560 target", url: "https://www.defenseworld.net/2026/12/20/palo-alto-networks-nasdaqpanw-stock-picked-up-by-analysts-at-bank-of-america.html" }
    ]
  },
};
