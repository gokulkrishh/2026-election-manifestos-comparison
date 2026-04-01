export const CATEGORIES = [
  "welfare",
  "freebies",
  "education",
  "healthcare",
  "agriculture",
  "women",
  "infrastructure",
  "employment",
  "governance",
  "economy",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  welfare: "Welfare & Cash Transfers",
  freebies: "Freebies (Goods/Services)",
  education: "Education",
  healthcare: "Healthcare",
  agriculture: "Agriculture & Farmers",
  women: "Women's Welfare",
  infrastructure: "Infrastructure & Water",
  employment: "Employment & Skills",
  governance: "Governance & Reform",
  economy: "Industry & Economy",
};

export const PARTY_COLORS = {
  DMK: {
    primary: "#e11d48",
    light: "#fecdd3",
    bg: "#fff1f2",
  },
  AIADMK: {
    primary: "#2563eb",
    light: "#bfdbfe",
    bg: "#eff6ff",
  },
  NTK: {
    primary: "#16a34a",
    light: "#bbf7d0",
    bg: "#f0fdf4",
  },
} as const;

export type PartyKey = keyof typeof PARTY_COLORS;

export const PARTIES: PartyKey[] = ["DMK", "AIADMK", "NTK"];

export const PARTY_FULL_NAMES: Record<PartyKey, string> = {
  DMK: "Dravida Munnetra Kazhagam",
  AIADMK: "All India Anna Dravida Munnetra Kazhagam",
  NTK: "Naam Tamilar Katchi",
};
