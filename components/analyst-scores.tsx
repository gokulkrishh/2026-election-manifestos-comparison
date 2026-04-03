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
import {
  partyScores,
  getOverallScore,
} from "@/data/scores";
import { PARTY_COLORS } from "@/data/categories";
import { useI18n } from "@/lib/i18n";
import type { ScoreDimension } from "@/data/scores";

const chartConfig = {
  DMK: { label: "DMK", color: PARTY_COLORS.DMK.primary },
  AIADMK: { label: "AIADMK", color: PARTY_COLORS.AIADMK.primary },
  NTK: { label: "NTK", color: PARTY_COLORS.NTK.primary },
} satisfies ChartConfig;

export function AnalystScores() {
  const { t } = useI18n();

  const dimensions = Object.keys(t.analystScores.dimensions) as ScoreDimension[];
  const data = dimensions.map((dim) => ({
    dimension: t.analystScores.dimensions[dim],
    DMK: partyScores.DMK.find((s) => s.dimension === dim)?.score ?? 0,
    AIADMK: partyScores.AIADMK.find((s) => s.dimension === dim)?.score ?? 0,
    NTK: partyScores.NTK.find((s) => s.dimension === dim)?.score ?? 0,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle className="font-heading text-xl">
            {t.analystScores.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-80 w-full">
            <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
              <PolarGrid stroke="#d6d3d1" />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{ fontSize: 11, fill: "#78716c" }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 10]}
                tick={{ fontSize: 10, fill: "#a8a29e" }}
                tickCount={6}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Radar
                name="DMK"
                dataKey="DMK"
                stroke={PARTY_COLORS.DMK.primary}
                fill={PARTY_COLORS.DMK.primary}
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Radar
                name="AIADMK"
                dataKey="AIADMK"
                stroke={PARTY_COLORS.AIADMK.primary}
                fill={PARTY_COLORS.AIADMK.primary}
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Radar
                name="NTK"
                dataKey="NTK"
                stroke={PARTY_COLORS.NTK.primary}
                fill={PARTY_COLORS.NTK.primary}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ChartContainer>
          <div className="flex justify-center gap-6 mt-2">
            {(["DMK", "AIADMK", "NTK"] as const).map((party) => (
              <div key={party} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: PARTY_COLORS[party].primary }}
                />
                <span className="text-sm font-medium">{party}</span>
                <span className="text-sm font-mono text-stone-500">
                  {getOverallScore(party)}/10
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="lg:col-span-2 space-y-4">
        {(["DMK", "AIADMK", "NTK"] as const).map((party) => (
          <Card key={party} className="gap-0 py-0">
            <CardHeader
              className="py-3 px-4"
              style={{ backgroundColor: PARTY_COLORS[party].bg }}
            >
              <CardTitle
                className="text-sm font-bold"
                style={{ color: PARTY_COLORS[party].primary }}
              >
                {party} — {getOverallScore(party)}/10
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 py-3">
              <p className="text-xs text-stone-600 leading-relaxed">
                {t.analystScores.commentary[party]}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
