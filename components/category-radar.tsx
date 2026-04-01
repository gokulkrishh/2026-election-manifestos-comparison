"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { manifestoData } from "@/data/manifestos";
import {
  CATEGORIES,
  CATEGORY_LABELS,
  PARTY_COLORS,
  type Category,
} from "@/data/categories";

const chartConfig = {
  DMK: { label: "DMK", color: PARTY_COLORS.DMK.primary },
  AIADMK: { label: "AIADMK", color: PARTY_COLORS.AIADMK.primary },
  NTK: { label: "NTK", color: PARTY_COLORS.NTK.primary },
} satisfies ChartConfig;

function getCategoryData() {
  return CATEGORIES.map((cat: Category) => ({
    category:
      CATEGORY_LABELS[cat].length > 16
        ? CATEGORY_LABELS[cat].slice(0, 14) + "..."
        : CATEGORY_LABELS[cat],
    fullCategory: CATEGORY_LABELS[cat],
    DMK: manifestoData.DMK.filter((p) => p.category === cat).length,
    AIADMK: manifestoData.AIADMK.filter((p) => p.category === cat).length,
    NTK: manifestoData.NTK.filter((p) => p.category === cat).length,
  }));
}

export function CategoryRadar() {
  const data = getCategoryData();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Promise Distribution by Category
        </CardTitle>
        <p className="text-sm text-stone-500">
          Number of promises each party makes per policy area. Shows where each
          party focuses its attention.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer config={chartConfig} className="h-80 w-full">
            <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="#d6d3d1" />
              <PolarAngleAxis
                dataKey="category"
                tick={{ fontSize: 10, fill: "#78716c" }}
              />
              <PolarRadiusAxis
                angle={90}
                tick={{ fontSize: 10, fill: "#a8a29e" }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(_label, payload) =>
                      payload?.[0]?.payload?.fullCategory ?? _label
                    }
                  />
                }
              />
              <Radar
                name="DMK"
                dataKey="DMK"
                stroke={PARTY_COLORS.DMK.primary}
                fill={PARTY_COLORS.DMK.primary}
                fillOpacity={0.12}
                strokeWidth={2}
              />
              <Radar
                name="AIADMK"
                dataKey="AIADMK"
                stroke={PARTY_COLORS.AIADMK.primary}
                fill={PARTY_COLORS.AIADMK.primary}
                fillOpacity={0.12}
                strokeWidth={2}
              />
              <Radar
                name="NTK"
                dataKey="NTK"
                stroke={PARTY_COLORS.NTK.primary}
                fill={PARTY_COLORS.NTK.primary}
                fillOpacity={0.12}
                strokeWidth={2}
              />
            </RadarChart>
          </ChartContainer>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wide text-stone-500 mb-3">
              Category Breakdown
            </p>
            {data.map((row) => (
              <div
                key={row.fullCategory}
                className="flex items-center gap-3 text-sm"
              >
                <span className="w-36 text-stone-600 truncate">
                  {row.fullCategory}
                </span>
                <div className="flex-1 flex items-center gap-1">
                  <div
                    className="h-5 rounded-sm flex items-center justify-center text-white text-xs font-mono"
                    style={{
                      width: `${Math.max(row.DMK * 12, 20)}px`,
                      backgroundColor: PARTY_COLORS.DMK.primary,
                    }}
                  >
                    {row.DMK}
                  </div>
                  <div
                    className="h-5 rounded-sm flex items-center justify-center text-white text-xs font-mono"
                    style={{
                      width: `${Math.max(row.AIADMK * 12, 20)}px`,
                      backgroundColor: PARTY_COLORS.AIADMK.primary,
                    }}
                  >
                    {row.AIADMK}
                  </div>
                  <div
                    className="h-5 rounded-sm flex items-center justify-center text-white text-xs font-mono"
                    style={{
                      width: `${Math.max(row.NTK * 12, 20)}px`,
                      backgroundColor: PARTY_COLORS.NTK.primary,
                    }}
                  >
                    {row.NTK}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex gap-4 mt-4 pt-3 border-t border-stone-200">
              {(["DMK", "AIADMK", "NTK"] as const).map((party) => (
                <div key={party} className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: PARTY_COLORS[party].primary }}
                  />
                  <span className="text-xs text-stone-600">{party}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
