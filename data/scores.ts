import type { PartyKey } from "./categories";

export type ScoreDimension =
  | "feasibility"
  | "fiscalResponsibility"
  | "vulnerableImpact"
  | "innovation"
  | "specificity"
  | "accountability";

export const SCORE_LABELS: Record<ScoreDimension, string> = {
  feasibility: "Feasibility",
  fiscalResponsibility: "Fiscal Responsibility",
  vulnerableImpact: "Impact on Vulnerable",
  innovation: "Innovation",
  specificity: "Specificity",
  accountability: "Accountability & Integrity",
};

export type PartyScore = {
  dimension: ScoreDimension;
  score: number; // 1-10
  rationale: string;
};

export const partyScores: Record<PartyKey, PartyScore[]> = {
  DMK: [
    {
      dimension: "feasibility",
      score: 7,
      rationale:
        "Most schemes are continuations of existing programs. But flagship 2021 promises (NEET abolition, liquor prohibition) were abandoned — raises questions about new promises.",
    },
    {
      dimension: "fiscalResponsibility",
      score: 3,
      rationale:
        "Women's scheme alone costs ~Rs. 31,000 crore/year. Combined with other freebies, recurring cost is massive. TN already Rs. 10 lakh crore in debt — Rs. 4 lakh crore from DMK alone.",
    },
    {
      dimension: "vulnerableImpact",
      score: 8,
      rationale:
        "Strong focus on women, elderly, disabled, fishing communities, SC/ST/OBC, and transgender welfare. Breakfast scheme directly helps children.",
    },
    {
      dimension: "innovation",
      score: 5,
      rationale:
        "Some forward-looking ideas (Global Talent Gateway, AI skill registry). But most schemes follow the same freebie-driven approach used for decades.",
    },
    {
      dimension: "specificity",
      score: 8,
      rationale:
        "Very detailed with specific monetary amounts and beneficiary counts. Rs. 131/kg paddy price, 1.31 crore women, etc.",
    },
    {
      dimension: "accountability",
      score: 3,
      rationale:
        "~74% of DMK MLAs have criminal cases (ADR). Multiple ministers under ED/CBI investigation. Only 13-75% of 2021 promises fulfilled (disputed). 2 flagship promises (NEET, liquor ban) quietly dropped.",
    },
  ],

  AIADMK: [
    {
      dimension: "feasibility",
      score: 4,
      rationale:
        "Universal Rs. 2,000/month to ALL families is extremely ambitious. Past track record shows only 33% of 2016 promises had government orders. Many 2026 promises are repeats of unfulfilled 2016 ones.",
    },
    {
      dimension: "fiscalResponsibility",
      score: 2,
      rationale:
        "Rs. 2,000/month to all families costs Rs. 48,000 crore/year. First-year costs with one-time items (Rs. 10K relief, two-wheelers, fridges, kitchen items) could exceed Rs. 1.2 lakh crore.",
    },
    {
      dimension: "vulnerableImpact",
      score: 6,
      rationale:
        "Universal transfer dilutes per-person impact. Physical goods (fridges, two-wheelers) create dependency. Strong on fishers and housing for homeless.",
    },
    {
      dimension: "innovation",
      score: 4,
      rationale:
        "Reliance on physical goods distribution (fridges, kitchen items, two-wheelers, sewing machines) is classic populism. Free IVF treatment is notable.",
    },
    {
      dimension: "specificity",
      score: 7,
      rationale:
        "198 numbered promises with amounts. But 'One Trillion Dollar Economy' target is vague. Many promises recycled from 2016 without explaining why they failed before.",
    },
    {
      dimension: "accountability",
      score: 4,
      rationale:
        "~23% of AIADMK MLAs have criminal cases (ADR). Sathankulam custodial deaths happened under AIADMK watch. Only ~33% of 2016 promises had government orders issued.",
    },
  ],

  NTK: [
    {
      dimension: "feasibility",
      score: 5,
      rationale:
        "Some structural reforms (5 capitals, federalism) require central cooperation. But job-creation plans, palm/milk economy, natural resource protection, and anti-corruption measures are directly implementable at state level.",
    },
    {
      dimension: "fiscalResponsibility",
      score: 9,
      rationale:
        "Only party explicitly AGAINST freebies. Zero recurring freebie cost. Focuses on building self-reliant economy (palm tree, milk, local manufacturing) that generates revenue instead of draining the treasury.",
    },
    {
      dimension: "vulnerableImpact",
      score: 7,
      rationale:
        "Addresses root causes: jobs over handouts, farmer price guarantees, women's economic self-reliance through government procurement, SC/ST representation in general constituencies. 50-50 gender candidate representation.",
    },
    {
      dimension: "innovation",
      score: 9,
      rationale:
        "Most innovative manifesto: anti-freebie stance, palm tree economy, self-reliant green economy (Cuba/Denmark/Iceland models), 5 capital cities, water-as-right, 154 millet varieties, anti-sand mafia. Paradigm shift from populism.",
    },
    {
      dimension: "specificity",
      score: 7,
      rationale:
        "462-page manifesto with 49 detailed chapters. Specific on water (692.78 TMC), agriculture, and governance. Detailed policy for every sector from mining to cinema to animal welfare.",
    },
    {
      dimension: "accountability",
      score: 9,
      rationale:
        "Zero criminal cases — fields clean candidates. 50-50 gender representation (117M/117W). SC/ST in general constituencies. Explicitly opposes corruption and freebie culture that fuels it.",
    },
  ],
};

export function getOverallScore(party: PartyKey): number {
  const scores = partyScores[party];
  return (
    Math.round(
      (scores.reduce((sum, s) => sum + s.score, 0) / scores.length) * 10
    ) / 10
  );
}

export const analystCommentary: Record<PartyKey, string> = {
  DMK: "DMK offers welfare continuity — building on existing schemes with bigger numbers. But at what cost? Their 2021 flagship promises (NEET abolition, liquor ban) were quietly dropped. ~74% of MLAs have criminal cases (ADR). TN is now Rs. 10 lakh crore in debt — Rs. 4 lakh crore added by DMK. The question voters must ask: is this sustainable governance or buying votes with public money?",
  AIADMK:
    "AIADMK doubles down on populist goods: two-wheelers, fridges, kitchen utilities, and universal cash transfers. Many 2026 promises are recycled from unfulfilled 2016 commitments (washing machines, LPG cylinders). With only 33% of past promises receiving government orders, voters should ask: why will this time be different?",
  NTK: "NTK breaks the Dravidian mold entirely — the only party that explicitly rejects freebies, calling them a debt trap. Their 462-page manifesto proposes self-reliance through palm tree economy, milk economy, local manufacturing, and natural resource protection. 50-50 gender representation in candidates (117M/117W) with SC/ST in general seats. The trade-off: no instant handouts, but a vision for sustainable growth and clean governance.",
};
