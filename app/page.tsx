"use client";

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
import { useI18n } from "@/lib/i18n";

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
  const { t } = useI18n();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Header />

      <div className="mt-10 space-y-12">
        <section>
          <SectionLabel number="01" title={t.sections.overview} />
          <PartyOverview />
        </section>

        <section>
          <SectionLabel number="02" title={t.sections.analystScores} />
          <AnalystScores />
        </section>

        <section>
          <SectionLabel number="03" title={t.sections.accountability} />
          <Accountability />
        </section>

        <section>
          <SectionLabel number="04" title={t.sections.freebieComparison} />
          <FreebieComparison />
        </section>

        <section>
          <SectionLabel number="05" title={t.sections.costEstimation} />
          <CostEstimation />
        </section>

        <section>
          <SectionLabel number="06" title={t.sections.categoryBreakdown} />
          <CategoryRadar />
        </section>

        <section>
          <SectionLabel number="07" title={t.sections.welfareCoverage} />
          <WelfareMatrix />
        </section>

        <section>
          <SectionLabel number="08" title={t.sections.budgetImpact} />
          <BudgetImpact />
        </section>

        <section>
          <SectionLabel number="09" title={t.sections.highlights} />
          <KeyHighlights />
        </section>
      </div>

      <footer className="mt-16 pt-6 border-t-2 border-stone-900">
        <div className="flex flex-col sm:flex-row justify-between gap-4 text-xs text-stone-500">
          <div>
            <p className="font-semibold text-stone-700">
              {t.footer.title}
            </p>
            <p className="mt-1">
              {t.footer.analysisNote}
            </p>
            <p className="mt-2 text-stone-400">
              {t.footer.languageNote}
            </p>
          </div>
          <div className="text-right">
            <p>
              {t.footer.sources}{" "}
              <span className="font-mono">dmk.in</span> |{" "}
              <span className="font-mono">aiadmk.com</span> |{" "}
              <span className="font-mono">makkalarasu.in</span>
            </p>
            <p className="mt-1">
              {t.footer.fiscalData}
            </p>
            <p className="mt-1">
              {t.footer.dataSource}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
