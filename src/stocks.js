// Initial 20-stock universe (15 US + 5 SG). Admin can edit and extend to 30.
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
  { symbol: "C6L.SI", name: "Singapore Airlines", market: "SG", exchange: "SGX", currency: "SGD" },
  { symbol: "C52.SI", name: "ComfortDelGro", market: "SG", exchange: "SGX", currency: "SGD" },
  { symbol: "C09.SI", name: "City Developments", market: "SG", exchange: "SGX", currency: "SGD" },
  { symbol: "VC2.SI", name: "Olam Group", market: "SG", exchange: "SGX", currency: "SGD" },
  { symbol: "OV8.SI", name: "Sheng Siong Group", market: "SG", exchange: "SGX", currency: "SGD" },
];
