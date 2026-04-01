import type { PartyKey } from "./categories";

// ── Criminal Cases Against MLAs/Ministers ──

export type CriminalRecord = {
  totalMLAsWithCases: number;
  totalMLAs: number;
  totalCases: number;
  seriousCharges: number;
  murderCharges: number;
  crimesAgainstWomen: number;
  source: string;
};

export const criminalRecords: Record<PartyKey, CriminalRecord> = {
  DMK: {
    totalMLAsWithCases: 98,
    totalMLAs: 132,
    totalCases: 0,
    seriousCharges: 0,
    murderCharges: 0,
    crimesAgainstWomen: 0,
    source: "ADR Report — ~74% of DMK MLAs have criminal cases",
  },
  AIADMK: {
    totalMLAsWithCases: 15,
    totalMLAs: 66,
    totalCases: 0,
    seriousCharges: 0,
    murderCharges: 0,
    crimesAgainstWomen: 0,
    source: "ADR Report — ~23% of AIADMK MLAs have criminal cases",
  },
  NTK: {
    totalMLAsWithCases: 0,
    totalMLAs: 0,
    totalCases: 0,
    seriousCharges: 0,
    murderCharges: 0,
    crimesAgainstWomen: 0,
    source: "No elected MLAs — first major election bid",
  },
};

// ── Key Corruption Cases ──

export type CorruptionCase = {
  party: PartyKey;
  name: string;
  role: string;
  caseType: string;
  amount?: string;
  status: "convicted" | "under_investigation" | "pending" | "raided";
  year: string;
};

export const corruptionCases: CorruptionCase[] = [
  // DMK
  {
    party: "DMK",
    name: "V. Senthil Balaji",
    role: "Minister (Electricity, Excise)",
    caseType: "Cash-for-jobs scam + money laundering",
    amount: "Rs. 67.7 crore",
    status: "under_investigation",
    year: "2024-26",
  },
  {
    party: "DMK",
    name: "K.N. Nehru",
    role: "Minister (Municipal Admin)",
    caseType: "ED investigation — kickbacks in municipal contracts",
    amount: "Rs. 1,020 crore alleged",
    status: "raided",
    year: "2025",
  },
  {
    party: "DMK",
    name: "M.R.K. Panneerselvam",
    role: "Minister (Agriculture)",
    caseType: "Disproportionate assets — Madras HC revived case",
    amount: "Rs. 4.31 crore",
    status: "pending",
    year: "2025",
  },
  {
    party: "DMK",
    name: "K. Ponmudy",
    role: "Former Minister (Higher Education)",
    caseType: "Disproportionate assets case revived",
    status: "pending",
    year: "2025",
  },
  {
    party: "DMK",
    name: "Thangam Thennarasu",
    role: "Finance Minister",
    caseType: "Disproportionate assets case revived",
    status: "pending",
    year: "2025",
  },

  // AIADMK
  {
    party: "AIADMK",
    name: "V.K. Sasikala",
    role: "Former AIADMK General Secretary",
    caseType: "Disproportionate assets — Supreme Court conviction",
    amount: "Rs. 66.44 crore",
    status: "convicted",
    year: "2017",
  },
  {
    party: "AIADMK",
    name: "E.K. Palaniswami (relative)",
    role: "AIADMK Chief — relative's firm raided",
    caseType: "Income tax raids — undisclosed revenue",
    amount: "Rs. 700+ crore unearthed",
    status: "raided",
    year: "2025",
  },
];

// ── Custodial Deaths ──

export const custodialDeaths = {
  dmkEra: {
    period: "2021-2026",
    totalDeaths: 27,
    directTorture: 24,
    encounters: 21,
    convictions: 0,
    notableCase:
      "Ajith Kumar (2025) — 44 injuries on body, CBI took over investigation",
  },
  aiadmkEra: {
    period: "2016-2021",
    notableCase:
      "Sathankulam (2020) — P. Jayaraj & J. Bennix beaten to death for keeping shop open during COVID. 9 police officers convicted (2026)",
    convictions: 9,
  },
  systemic:
    "300+ persons entered Puzhal Prison in 2024 with broken limbs (RTI data). 62% of TN MLAs have criminal cases (ADR).",
};

// ── Broken / Repeated Promises ──

export type BrokenPromise = {
  party: PartyKey;
  promise: string;
  year: string;
  status: "broken" | "dropped" | "partial" | "repeated";
  detail: string;
};

export const brokenPromises: BrokenPromise[] = [
  // DMK
  {
    party: "DMK",
    promise: "Abolish NEET exam",
    year: "2021",
    status: "broken",
    detail:
      "Flagship 2021 promise. President withheld assent, SC dismissed. Quietly dropped from 2026 manifesto.",
  },
  {
    party: "DMK",
    promise: "Liquor prohibition",
    year: "2021",
    status: "dropped",
    detail:
      "Promised in 2021 manifesto. Completely excluded from 2026 manifesto. TASMAC revenue too valuable.",
  },
  {
    party: "DMK",
    promise: "Rs. 100 cooking gas subsidy",
    year: "2021",
    status: "broken",
    detail: "Promised to all ration cardholders. Never implemented.",
  },
  {
    party: "DMK",
    promise: "Significant diesel price reduction",
    year: "2021",
    status: "partial",
    detail: "Only Rs. 2-3 reduction achieved instead of promised amounts.",
  },
  {
    party: "DMK",
    promise: "Assembly sessions 100+ days/year",
    year: "2021",
    status: "broken",
    detail: "Average sitting days remain lower than even the AIADMK regime.",
  },
  {
    party: "DMK",
    promise: "500 Kalaignar Canteens",
    year: "2021",
    status: "partial",
    detail: "Only partial rollout achieved.",
  },

  // AIADMK
  {
    party: "AIADMK",
    promise: "Amma washing machines for every family",
    year: "2016",
    status: "broken",
    detail: "Promise made in 2016 manifesto. Never fully implemented.",
  },
  {
    party: "AIADMK",
    promise: "6 free LPG cylinders annually",
    year: "2016",
    status: "broken",
    detail: "Promised in 2016. Not delivered to most beneficiaries.",
  },
  {
    party: "AIADMK",
    promise: "Rs. 25,000 + 4g gold at marriage",
    year: "2016",
    status: "partial",
    detail:
      "Partially implemented but with massive delays and eligibility restrictions.",
  },
  {
    party: "AIADMK",
    promise: "Government jobs creation",
    year: "2016",
    status: "broken",
    detail:
      "Promised mass government recruitment. Only 33% of 507 promises had govt orders issued.",
  },
  {
    party: "AIADMK",
    promise: "Mobile hospitals in every district",
    year: "2016",
    status: "broken",
    detail: "Largely unfulfilled despite being a key healthcare promise.",
  },
];

// ── Promise Fulfillment Rate ──

export const fulfillmentRates: Record<
  PartyKey,
  { claimed: number; opposition: number; period: string }
> = {
  DMK: {
    claimed: 75,
    opposition: 13,
    period: "2021-2026 (505 promises)",
  },
  AIADMK: {
    claimed: 60,
    opposition: 33,
    period: "2016-2021 (507 promises)",
  },
  NTK: {
    claimed: 0,
    opposition: 0,
    period: "First election — no prior track record to judge",
  },
};

// ── Candidate Representation ──

export type CandidateData = {
  total: number;
  men: number;
  women: number;
  transgender: number;
  scStInGeneral: boolean;
  equalRepresentation: boolean;
  note: string;
};

export const candidateData: Record<PartyKey, CandidateData | null> = {
  DMK: null, // data not yet available
  AIADMK: null, // data not yet available
  NTK: {
    total: 234,
    men: 117,
    women: 117,
    transgender: 0,
    scStInGeneral: true,
    equalRepresentation: true,
    note: "50-50 gender representation. Candidates chosen on social representation, not caste dominance.",
  },
};

export type CommunityRepresentation = {
  community: string;
  detail: string;
};

export const ntkCommunityRepresentation: CommunityRepresentation[] = [
  {
    community: "Dalits",
    detail:
      "Fielded in general (unreserved) constituencies — especially in western districts where they are usually denied representation.",
  },
  {
    community: "Tribal Communities",
    detail:
      "Tribal candidates in unreserved constituencies — communities that have almost never had legislative representation.",
  },
  {
    community: "Brahmins",
    detail:
      "6 Brahmin candidates fielded statewide — including T-Nagar, Mylapore, Saidapet. Counters Dravidian anti-Brahmin politics.",
  },
  {
    community: "Smaller OBC Groups",
    detail:
      "Non-dominant OBC communities who are numerically small and ignored by both Dravidian parties given tickets.",
  },
  {
    community: "Mukkulathors & Yadhavs",
    detail:
      "Fielded in Tirunelveli and Thoothukudi districts — south TN where Dravidian parties usually only pick Nadar candidates.",
  },
  {
    community: "Transgender",
    detail:
      "First transgender candidate by any major TN party — true social inclusion, not tokenism.",
  },
];
