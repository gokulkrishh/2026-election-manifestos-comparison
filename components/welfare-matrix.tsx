"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PARTY_COLORS } from "@/data/categories";
import { useI18n } from "@/lib/i18n";

const strengthMap: Record<number, "strong" | "moderate" | "weak" | "none"> = {
  0: "strong",
  1: "moderate",
  2: "weak",
  3: "moderate",
  4: "moderate",
  5: "strong",
  6: "weak",
  7: "none",
};

// Strength data per row (dmk, aiadmk, ntk)
const strengthData: Array<["strong" | "moderate" | "weak" | "none", "strong" | "moderate" | "weak" | "none", "strong" | "moderate" | "weak" | "none"]> = [
  ["moderate", "moderate", "strong"],  // Women
  ["moderate", "moderate", "strong"],  // Farmers
  ["weak", "weak", "strong"],          // Jobs
  ["moderate", "moderate", "strong"],  // Students
  ["moderate", "moderate", "moderate"], // Healthcare
  ["moderate", "moderate", "strong"],  // Fishers
  ["none", "weak", "strong"],          // Anti-Corruption
  ["none", "none", "strong"],          // State Debt
];

const strengthColors = {
  strong: "bg-emerald-100 text-emerald-800 border-emerald-200",
  moderate: "bg-amber-50 text-amber-800 border-amber-200",
  weak: "bg-stone-100 text-stone-600 border-stone-200",
  none: "bg-stone-50 text-stone-400 border-stone-100",
};

const strengthDots = {
  strong: "\u25CF\u25CF\u25CF",
  moderate: "\u25CF\u25CF\u25CB",
  weak: "\u25CF\u25CB\u25CB",
  none: "\u25CB\u25CB\u25CB",
};

export function WelfareMatrix() {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.welfareMatrix.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.welfareMatrix.subtitle}{" "}
          <span className="font-mono">{"\u25CF\u25CF\u25CF"}</span> = {t.welfareMatrix.legend.strong},{" "}
          <span className="font-mono">{"\u25CF\u25CF\u25CB"}</span> = {t.welfareMatrix.legend.moderate},{" "}
          <span className="font-mono">{"\u25CF\u25CB\u25CB"}</span> = {t.welfareMatrix.legend.weak},{" "}
          <span className="font-mono">{"\u25CB\u25CB\u25CB"}</span> = {t.welfareMatrix.legend.none}.
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="grid gap-3">
          {/* Header */}
          <div className="grid grid-cols-4 gap-3 pb-2 border-b-2 border-stone-300">
            <div className="text-sm font-semibold text-stone-700">
              {t.welfareMatrix.welfareArea}
            </div>
            <div
              className="text-sm font-bold text-center"
              style={{ color: PARTY_COLORS.DMK.primary }}
            >
              DMK
            </div>
            <div
              className="text-sm font-bold text-center"
              style={{ color: PARTY_COLORS.AIADMK.primary }}
            >
              AIADMK
            </div>
            <div
              className="text-sm font-bold text-center"
              style={{ color: PARTY_COLORS.NTK.primary }}
            >
              NTK
            </div>
          </div>

          {/* Rows */}
          {t.welfareMatrix.rows.map((row, idx) => {
            const [dmkStrength, aiadmkStrength, ntkStrength] = strengthData[idx];
            const cells = [
              { key: "dmk", text: row.dmk, strength: dmkStrength },
              { key: "aiadmk", text: row.aiadmk, strength: aiadmkStrength },
              { key: "ntk", text: row.ntk, strength: ntkStrength },
            ];

            return (
              <div
                key={row.area}
                className="grid grid-cols-4 gap-3 items-stretch"
              >
                <div className="flex items-center text-sm font-medium text-stone-700">
                  {row.area}
                </div>
                {cells.map((cell) => (
                  <div
                    key={cell.key}
                    className={`rounded-md border p-2.5 ${strengthColors[cell.strength]}`}
                  >
                    <div className="text-xs font-mono mb-1">
                      {strengthDots[cell.strength]}
                    </div>
                    <p className="text-xs leading-snug">{cell.text}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
