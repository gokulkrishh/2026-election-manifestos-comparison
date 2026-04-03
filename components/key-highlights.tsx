"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARTY_COLORS, type PartyKey } from "@/data/categories";
import { useI18n } from "@/lib/i18n";

const typeStyles = {
  bold: "bg-blue-50 border-blue-200 text-blue-700",
  unique: "bg-violet-50 border-violet-200 text-violet-700",
  concern: "bg-red-50 border-red-200 text-red-700",
};

export function KeyHighlights() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-2xl font-bold mb-1">
          {t.keyHighlights.title}
        </h3>
        <p className="text-sm text-stone-500">
          {t.keyHighlights.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(["DMK", "AIADMK", "NTK"] as const).map((party) => (
          <Card
            key={party}
            className="border-t-4 gap-0 py-0"
            style={{ borderTopColor: PARTY_COLORS[party].primary }}
          >
            <CardHeader
              className="py-3 px-4"
              style={{ backgroundColor: PARTY_COLORS[party].bg }}
            >
              <CardTitle
                className="text-lg font-heading"
                style={{ color: PARTY_COLORS[party].primary }}
              >
                {party}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 py-3 space-y-3">
              {t.keyHighlights.highlights[party].map((h, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`text-xs ${typeStyles[h.type as keyof typeof typeStyles]}`}
                    >
                      {t.keyHighlights.typeLabels[h.type as keyof typeof t.keyHighlights.typeLabels]}
                    </Badge>
                    <span className="text-xs font-semibold text-stone-700">
                      {h.label}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {h.text}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
