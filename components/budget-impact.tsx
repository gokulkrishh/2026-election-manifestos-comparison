"use client";

import { Pie, PieChart, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  getTotalAnnualCost,
  getCostAsPercentOfBudget,
  getCostAsPercentOfGDP,
  TN_FISCAL,
} from "@/data/cost-estimates";
import { PARTY_COLORS, type PartyKey } from "@/data/categories";
import { useI18n } from "@/lib/i18n";

function BudgetDonut({ party }: { party: PartyKey }) {
  const { t } = useI18n();
  const cost = getTotalAnnualCost(party);
  const budgetPct = getCostAsPercentOfBudget(party);
  const gdpPct = getCostAsPercentOfGDP(party);
  const remaining = Math.max(TN_FISCAL.stateBudget2025 - cost, 0);

  const chartConfig = {
    freebies: { label: t.budgetImpact.freebieCost },
    remaining: { label: t.budgetImpact.remaining },
  } satisfies ChartConfig;

  const data = [
    { name: t.budgetImpact.freebieCost, value: cost, fill: PARTY_COLORS[party].primary },
    { name: t.budgetImpact.remaining, value: remaining, fill: "#e7e5e4" },
  ];

  return (
    <div className="text-center">
      <h4
        className="text-sm font-bold mb-2"
        style={{ color: PARTY_COLORS[party].primary }}
      >
        {party}
      </h4>
      <ChartContainer config={chartConfig} className="h-48 w-full">
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                formatter={(value) => (
                  <span className="font-mono">
                    Rs. {Number(value).toLocaleString()} cr
                  </span>
                )}
              />
            }
          />
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={2}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className="mt-2 space-y-1">
        <p className="font-mono text-2xl font-bold">{budgetPct}%</p>
        <p className="text-xs text-stone-500">{t.common.ofStateBudget}</p>
        <p className="text-xs text-stone-400">
          {gdpPct}% {t.common.ofGDP} | Rs. {(cost / 1000).toFixed(0)}K cr/yr
        </p>
      </div>
    </div>
  );
}

export function BudgetImpact() {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.budgetImpact.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.budgetImpact.subtitle}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <BudgetDonut party="DMK" />
          <BudgetDonut party="AIADMK" />
          <BudgetDonut party="NTK" />
        </div>
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-xs text-amber-800 leading-relaxed">
            <span className="font-bold">{t.budgetImpact.analystNoteLabel}</span>{" "}
            {t.budgetImpact.analystNote}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
