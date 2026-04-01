import { Header } from "@/components/header";
import { PartyOverview } from "@/components/party-overview";
import { AnalystScores } from "@/components/analyst-scores";
import { FreebieComparison } from "@/components/freebie-comparison";
import { CostEstimation } from "@/components/cost-estimation";
import { CategoryRadar } from "@/components/category-radar";
import { WelfareMatrix } from "@/components/welfare-matrix";
import { BudgetImpact } from "@/components/budget-impact";
import { KeyHighlights } from "@/components/key-highlights";
import { Accountability } from "@/components/accountability";

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-xs font-mono text-stone-400 tabular-nums">
        {number}
      </span>
      <div className="h-px flex-1 bg-stone-300" />
      <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
        {title}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Header />

      <div className="mt-10 space-y-12">
        <section>
          <SectionLabel number="01" title="Overview" />
          <PartyOverview />
        </section>

        <section>
          <SectionLabel number="02" title="Analyst Scores" />
          <AnalystScores />
        </section>

        <section>
          <SectionLabel number="03" title="Accountability & Track Record" />
          <Accountability />
        </section>

        <section>
          <SectionLabel number="04" title="Freebie Comparison" />
          <FreebieComparison />
        </section>

        <section>
          <SectionLabel number="05" title="Cost Estimation" />
          <CostEstimation />
        </section>

        <section>
          <SectionLabel number="06" title="Category Breakdown" />
          <CategoryRadar />
        </section>

        <section>
          <SectionLabel number="07" title="Welfare Coverage" />
          <WelfareMatrix />
        </section>

        <section>
          <SectionLabel number="08" title="Budget Impact" />
          <BudgetImpact />
        </section>

        <section>
          <SectionLabel number="09" title="Highlights" />
          <KeyHighlights />
        </section>
      </div>

      <footer className="mt-16 pt-6 border-t-2 border-stone-900">
        <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs text-stone-500">
          <div>
            <p className="font-semibold text-stone-700">
              2026 Tamil Nadu Election Manifesto Comparison
            </p>
            <p className="mt-1">
              Analysis based on official party manifestos. Cost estimates are
              approximate and based on publicly available demographic and fiscal
              data. Criminal cases data from ADR (Association for Democratic
              Reforms).
            </p>
            <p className="mt-2 text-stone-400">
              Available in English. Tamil translation coming soon.
            </p>
          </div>
          <div className="text-right">
            <p>
              Sources:{" "}
              <span className="font-mono">dmk.in</span> |{" "}
              <span className="font-mono">aiadmk.com</span> |{" "}
              <span className="font-mono">makkalarasu.in</span>
            </p>
            <p className="mt-1">
              TN Budget FY25: Rs. 4.5L cr | GDP: Rs. 25L cr | Pop: 8 cr
            </p>
            <p className="mt-1">
              Data: ADR, ED, CBI, News reports
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
