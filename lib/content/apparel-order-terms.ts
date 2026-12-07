export const APPAREL_ORDER_TERMS = {
  blank: { minimum: 50, sampleDays: "3", sampleUsd: "20–25" },
  logo: { minimum: 50, sampleDays: "5–8", sampleUsd: "50", bulkDays: "12–18" },
  cutAndSew: { minimum: 100, sizes: 4, sampleDays: "8–15", sampleUsd: "50", bulkDays: "24–30" },
} as const;

export const PACKAGING_ORDER_TERMS = {
  mainLabel: { minimum: "1,000", blackAndWhiteUsd: "0.10", colorUsd: "0.15" },
  careLabel: { quantity: 300, otherMaterialUsd: 30 },
  hangTag: { quantity: "1,000", usd: 100 },
  polybag: { quantity: "1,000", usd: 150 },
} as const;
