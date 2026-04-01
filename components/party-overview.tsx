import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { manifestoData } from "@/data/manifestos";
import { PARTY_COLORS, PARTY_FULL_NAMES, type PartyKey } from "@/data/categories";
import { getOverallScore } from "@/data/scores";
import { getTotalAnnualCost, getCostAsPercentOfBudget } from "@/data/cost-estimates";

const partyHighlights: Record<PartyKey, { headline: string; amount: string }> = {
  DMK: {
    headline: "Rs. 2,000/mo to 1.31cr women",
    amount: "Rs. 31,440 cr/yr",
  },
  AIADMK: {
    headline: "Rs. 2,000/mo + free fridges",
    amount: "Rs. 48,000 cr/yr",
  },
  NTK: {
    headline: "ZERO freebies — Jobs & self-reliance",
    amount: "Rs. 0 freebie cost",
  },
};

export function PartyOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {(["DMK", "AIADMK", "NTK"] as const).map((party) => {
        const colors = PARTY_COLORS[party];
        const promises = manifestoData[party];
        const score = getOverallScore(party);
        const annualCost = getTotalAnnualCost(party);
        const budgetPct = getCostAsPercentOfBudget(party);
        const highlight = partyHighlights[party];

        return (
          <Card
            key={party}
            className="relative overflow-hidden border-t-4 gap-0 py-0"
            style={{ borderTopColor: colors.primary }}
          >
            <CardHeader
              className="pb-3 pt-5 px-5"
              style={{ backgroundColor: colors.bg }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="font-heading text-2xl font-bold"
                    style={{ color: colors.primary }}
                  >
                    {party}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {PARTY_FULL_NAMES[party]}
                  </p>
                </div>
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-full text-white font-bold text-lg font-mono"
                  style={{ backgroundColor: colors.primary }}
                >
                  {score}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4 pb-5 px-5 space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  {promises.length} promises
                </Badge>
                <Badge variant="outline" className="font-mono text-xs">
                  {budgetPct}% of budget
                </Badge>
              </div>

              <div
                className="rounded-md p-3"
                style={{ backgroundColor: colors.bg }}
              >
                <p className="text-xs uppercase tracking-wide text-stone-500 mb-1">
                  Top Freebie
                </p>
                <p className="text-sm font-semibold leading-snug">
                  {highlight.headline}
                </p>
                <p
                  className="text-lg font-mono font-bold mt-1"
                  style={{ color: colors.primary }}
                >
                  {highlight.amount}
                </p>
              </div>

              <div className="flex justify-between text-xs text-stone-500 pt-1">
                <span>
                  Annual cost:{" "}
                  <span className="font-mono font-semibold text-stone-700">
                    Rs. {(annualCost / 100).toFixed(0)}K cr
                  </span>
                </span>
                <span>
                  Score:{" "}
                  <span className="font-mono font-semibold text-stone-700">
                    {score}/10
                  </span>
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
