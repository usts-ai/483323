export const kpiMock = [
  { label: "Transactions suivies", value: "2,4 M", delta: "+12 %" },
  { label: "Sources agrégées", value: "186", delta: "+4" },
  { label: "Latence médiane", value: "42 ms", delta: "-8 %" },
  { label: "Précision modèle", value: "94,2 %", delta: "+0,6 pt" },
];

export const barSeries = [
  { city: "Paris", v: 92 },
  { city: "Lyon", v: 71 },
  { city: "Bordeaux", v: 64 },
  { city: "Nantes", v: 58 },
  { city: "Marseille", v: 52 },
];

export const forecastPoints = [
  { m: "Jan", y: 42 },
  { m: "Fév", y: 45 },
  { m: "Mar", y: 44 },
  { m: "Avr", y: 49 },
  { m: "Mai", y: 53 },
  { m: "Juin", y: 58 },
];

export const apiEndpointsMock = [
  { path: "/v1/marche/tendances", rps: "1,2k", lat: "38 ms" },
  { path: "/v1/scoring/quartier", rps: "860", lat: "51 ms" },
  { path: "/v1/previsions/prix", rps: "420", lat: "44 ms" },
];
