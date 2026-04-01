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

const chartConfig = {
  freebies: { label: "Freebie Cost" },
  remaining: { label: "Remaining Budget" },
} satisfies ChartConfig;

function BudgetDonut({ party }: { party: PartyKey }) {
  const cost = getTotalAnnualCost(party);
  const budgetPct = getCostAsPercentOfBudget(party);
  const gdpPct = getCostAsPercentOfGDP(party);
  const remaining = Math.max(TN_FISCAL.stateBudget2025 - cost, 0);

  const data = [
    { name: "Freebie Cost", value: cost, fill: PARTY_COLORS[party].primary },
    { name: "Remaining", value: remaining, fill: "#e7e5e4" },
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
        <p className="text-xs text-stone-500">of state budget</p>
        <p className="text-xs text-stone-400">
          {gdpPct}% of GDP | Rs. {(cost / 1000).toFixed(0)}K cr/yr
        </p>
      </div>
    </div>
  );
}

export function BudgetImpact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Budget Impact Analysis
        </CardTitle>
        <p className="text-sm text-stone-500">
          Recurring annual freebie cost as a percentage of TN&apos;s Rs. 4.5 lakh
          crore state budget and Rs. 25 lakh crore GDP.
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
            <span className="font-bold">Analyst Note:</span> These estimates
            cover only the major recurring schemes. Actual fiscal impact would
            depend on phased implementation, revenue growth, and central funding.
            NTK estimates are particularly rough as their manifesto focuses on
            structural reforms rather than direct cash schemes. All parties&apos;
            promises significantly exceed the state&apos;s current welfare
            allocation of ~Rs. 80,000 crore.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
