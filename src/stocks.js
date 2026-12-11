// Default universe: 15 US stocks (SG removed to save API cost). Admin can edit and extend to 30.
// `symbol` is the Yahoo Finance symbol used for price data; SGX names use the .SI suffix.
export const DEFAULT_STOCKS = [
  { symbol: "RBLX", name: "Roblox", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "KOPN", name: "Kopin", market: "US", exchange: "NASDAQ", currency: "USD" },
  { symbol: "VKTX", name: "Viking Therapeutics", market: "US", exchange: "NASDAQ", currency: "USD" },
  { symbol: "PATH", name: "UiPath", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "META", name: "Meta Platforms", market: "US", exchange: "NASDAQ", currency: "USD" },
  { symbol: "MSFT", name: "Microsoft", market: "US", exchange: "NASDAQ", currency: "USD" },
  { symbol: "NKE", name: "Nike", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "NVDA", name: "Nvidia", market: "US", exchange: "NASDAQ", currency: "USD" },
  { symbol: "CAT", name: "Caterpillar", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "UNH", name: "UnitedHealth Group", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "PSQL", name: "PSQL (verify ticker)", market: "US", exchange: "", currency: "USD" },
  { symbol: "UBER", name: "Uber Technologies", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "SE", name: "Sea Limited", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "BA", name: "Boeing", market: "US", exchange: "NYSE", currency: "USD" },
  { symbol: "NVA", name: "Nova Minerals", market: "US", exchange: "NASDAQ", currency: "USD" },
];
