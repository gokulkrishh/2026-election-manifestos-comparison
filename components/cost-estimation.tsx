"use client";

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { majorFreebies, TN_FISCAL } from "@/data/cost-estimates";
import { PARTY_COLORS } from "@/data/categories";

const chartConfig = {
  cost: { label: "Cost (Rs. crore)" },
  DMK: { label: "DMK", color: PARTY_COLORS.DMK.primary },
  AIADMK: { label: "AIADMK", color: PARTY_COLORS.AIADMK.primary },
  NTK: { label: "NTK", color: PARTY_COLORS.NTK.primary },
} satisfies ChartConfig;

function getTopCosts() {
  return majorFreebies
    .filter((f) => !f.isOneTime)
    .sort((a, b) => b.annualCostCrores - a.annualCostCrores)
    .slice(0, 10)
    .map((f) => ({
      scheme: f.scheme.length > 30 ? f.scheme.slice(0, 28) + "..." : f.scheme,
      fullScheme: f.scheme,
      cost: f.annualCostCrores,
      party: f.party,
      color: PARTY_COLORS[f.party].primary,
    }));
}

export function CostEstimation() {
  const data = getTopCosts();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Top 10 Recurring Annual Costs
        </CardTitle>
        <p className="text-sm text-stone-500">
          Estimated annual cost of major recurring promises (in Rs. crore).
          Dashed line = TN annual state revenue (Rs. 2.5 lakh crore).
        </p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-96 w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#e7e5e4"
            />
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: "#78716c" }}
              tickFormatter={(v: number) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v)
              }
            />
            <YAxis
              dataKey="scheme"
              type="category"
              width={180}
              tick={{ fontSize: 11, fill: "#57534e" }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, _name, item) => (
                    <span className="font-mono">
                      Rs. {Number(value).toLocaleString()} cr ({item.payload.party})
                    </span>
                  )}
                  labelFormatter={(_label, payload) =>
                    payload?.[0]?.payload?.fullScheme ?? _label
                  }
                />
              }
            />
            <ReferenceLine
              x={TN_FISCAL.stateRevenue}
              stroke="#78716c"
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{
                value: "State Revenue",
                position: "top",
                fontSize: 11,
                fill: "#78716c",
              }}
            />
            <Bar dataKey="cost" radius={[0, 4, 4, 0]} barSize={20}>
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(["DMK", "AIADMK", "NTK"] as const).map((party) => {
            const total = majorFreebies
              .filter((f) => f.party === party && !f.isOneTime)
              .reduce((s, f) => s + f.annualCostCrores, 0);
            const oneTime = majorFreebies
              .filter((f) => f.party === party && f.isOneTime)
              .reduce((s, f) => s + f.annualCostCrores, 0);
            return (
              <div
                key={party}
                className="rounded-lg p-3 text-center"
                style={{ backgroundColor: PARTY_COLORS[party].bg }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-wide"
                  style={{ color: PARTY_COLORS[party].primary }}
                >
                  {party}
                </p>
                <p className="font-mono text-xl font-bold mt-1">
                  Rs. {(total / 1000).toFixed(0)}K cr
                </p>
                <p className="text-xs text-stone-500">
                  recurring/year
                </p>
                {oneTime > 0 && (
                  <p className="text-xs text-stone-400 mt-1">
                    + Rs. {oneTime.toLocaleString()} cr one-time
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
