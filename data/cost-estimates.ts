import type { PartyKey } from "./categories";

export type CostEstimate = {
  scheme: string;
  party: PartyKey;
  annualCostCrores: number;
  isOneTime: boolean;
  note?: string;
};

// Tamil Nadu fiscal context
export const TN_FISCAL = {
  population: 8_00_00_000, // 8 crore
  households: 2_00_00_000, // 2 crore
  stateBudget2025: 4_50_000, // Rs. 4.5 lakh crore (in crores)
  stateGDP: 25_00_000, // Rs. 25 lakh crore (in crores)
  stateRevenue: 2_50_000, // Rs. 2.5 lakh crore (in crores)
  existingWelfareSpend: 80_000, // Rs. 80,000 crore (estimated current welfare spend)
};

export const majorFreebies: CostEstimate[] = [
  // DMK
  {
    scheme: "Women's Rs. 2,000/month (1.31cr)",
    party: "DMK",
    annualCostCrores: 31440,
    isOneTime: false,
    note: "Doubled from Rs. 1,000 to Rs. 2,000/month",
  },
  {
    scheme: "Senior Citizen Pension Rs. 2,000/month",
    party: "DMK",
    annualCostCrores: 9600,
    isOneTime: false,
  },
  {
    scheme: "Disability Allowance Rs. 2,500/month",
    party: "DMK",
    annualCostCrores: 3000,
    isOneTime: false,
  },
  {
    scheme: "Temple Restoration (5,000+ temples)",
    party: "DMK",
    annualCostCrores: 1000,
    isOneTime: true,
    note: "Renovation of 5,000+ temples — exact cost not specified in manifesto",
  },
  {
    scheme: "Free Breakfast Scheme",
    party: "DMK",
    annualCostCrores: 580,
    isOneTime: false,
  },
  {
    scheme: "Free Bus Travel for Women",
    party: "DMK",
    annualCostCrores: 1200,
    isOneTime: false,
  },
  {
    scheme: "Urban Water Supply Expansion",
    party: "DMK",
    annualCostCrores: 2000,
    isOneTime: false,
    note: "New schemes across urban areas — exact cost not specified",
  },
  {
    scheme: "Metro Rail Expansion",
    party: "DMK",
    annualCostCrores: 5000,
    isOneTime: false,
    note: "Expansion to Coimbatore and Madurai",
  },

  // AIADMK
  {
    scheme: "Rs. 2,000/month ALL families (2cr)",
    party: "AIADMK",
    annualCostCrores: 48000,
    isOneTime: false,
  },
  {
    scheme: "Rs. 10,000 Household Relief",
    party: "AIADMK",
    annualCostCrores: 20000,
    isOneTime: true,
  },
  {
    scheme: "5 Lakh Free Two-Wheelers",
    party: "AIADMK",
    annualCostCrores: 4000,
    isOneTime: true,
  },
  {
    scheme: "150-Day Work Guarantee",
    party: "AIADMK",
    annualCostCrores: 5000,
    isOneTime: false,
    note: "Additional cost of expanding from 100 to 150 days",
  },
  {
    scheme: "Free Refrigerators (2.22cr families)",
    party: "AIADMK",
    annualCostCrores: 3000,
    isOneTime: true,
    note: "Free refrigerators for all rice ration card holders",
  },
  {
    scheme: "Senior/Disability Pension Rs. 2,000",
    party: "AIADMK",
    annualCostCrores: 8000,
    isOneTime: false,
  },
  {
    scheme: "2,000 Amma Mini Clinics",
    party: "AIADMK",
    annualCostCrores: 1500,
    isOneTime: false,
    note: "Reopen mini clinics, not full PHCs",
  },

  // NTK
  {
    scheme: "5 Capital Cities",
    party: "NTK",
    annualCostCrores: 50000,
    isOneTime: false,
    note: "Rough estimate — massive infrastructure project over 10+ years",
  },
  {
    scheme: "692.78 TMC Water Management",
    party: "NTK",
    annualCostCrores: 30000,
    isOneTime: false,
    note: "Rough estimate — dams, canals, reservoirs, monitoring systems",
  },
  {
    scheme: "Traditional Agriculture Revival",
    party: "NTK",
    annualCostCrores: 2000,
    isOneTime: false,
    note: "Seed banks, millet programs, rainfed systems",
  },
  {
    scheme: "Port & Maritime Development",
    party: "NTK",
    annualCostCrores: 3000,
    isOneTime: false,
    note: "Rough estimate",
  },
];

export function getTotalAnnualCost(party: PartyKey): number {
  return majorFreebies
    .filter((f) => f.party === party && !f.isOneTime)
    .reduce((sum, f) => sum + f.annualCostCrores, 0);
}

export function getTotalOneTimeCost(party: PartyKey): number {
  return majorFreebies
    .filter((f) => f.party === party && f.isOneTime)
    .reduce((sum, f) => sum + f.annualCostCrores, 0);
}

export function getCostAsPercentOfBudget(party: PartyKey): number {
  return Math.round(
    (getTotalAnnualCost(party) / TN_FISCAL.stateBudget2025) * 100
  );
}

export function getCostAsPercentOfGDP(party: PartyKey): number {
  return Math.round(
    (getTotalAnnualCost(party) / TN_FISCAL.stateGDP) * 1000
  ) / 10;
}
