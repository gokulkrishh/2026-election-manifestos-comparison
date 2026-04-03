"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARTY_COLORS, type PartyKey } from "@/data/categories";
import {
  criminalRecords,
  fulfillmentRates,
  candidateData,
} from "@/data/governance";
import { useI18n } from "@/lib/i18n";

function CriminalCasesSection() {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.accountability.criminalCases.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.accountability.criminalCases.subtitle}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(["DMK", "AIADMK", "NTK"] as const).map((party) => {
            const record = criminalRecords[party];
            const pct =
              record.totalMLAs > 0
                ? Math.round(
                    (record.totalMLAsWithCases / record.totalMLAs) * 100
                  )
                : 0;
            return (
              <div
                key={party}
                className="rounded-lg border p-4"
                style={{
                  borderColor: PARTY_COLORS[party].primary,
                  backgroundColor: PARTY_COLORS[party].bg,
                }}
              >
                <p
                  className="text-sm font-bold"
                  style={{ color: PARTY_COLORS[party].primary }}
                >
                  {party}
                </p>
                <p className="font-mono text-3xl font-bold mt-1">
                  {record.totalMLAsWithCases > 0
                    ? `${pct}%`
                    : "0"}
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  {record.totalMLAsWithCases > 0
                    ? t.common.mlasWithCases
                        .replace("{count}", String(record.totalMLAsWithCases))
                        .replace("{total}", String(record.totalMLAs))
                    : record.source}
                </p>
                {record.totalCases > 0 && (
                  <div className="mt-2 space-y-1 text-xs text-stone-600">
                    <p>
                      {t.common.totalCases}{" "}
                      <span className="font-mono font-bold">
                        {record.totalCases.toLocaleString()}
                      </span>
                    </p>
                    {record.seriousCharges > 0 && (
                      <p>
                        {t.common.seriousCases}{" "}
                        <span className="font-mono font-bold text-red-700">
                          {record.seriousCharges}
                        </span>
                      </p>
                    )}
                    {record.murderCharges > 0 && (
                      <p>
                        {t.common.murderCharges}{" "}
                        <span className="font-mono font-bold text-red-700">
                          {record.murderCharges}
                        </span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function BrokenPromisesSection() {
  const { t } = useI18n();

  const grouped = {
    DMK: t.accountability.brokenPromiseData.DMK,
    AIADMK: t.accountability.brokenPromiseData.AIADMK,
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.accountability.brokenPromises.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.accountability.brokenPromises.subtitle}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {(["DMK", "AIADMK"] as const).map((party) => {
            const rate = fulfillmentRates[party];
            return (
              <div key={party}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-sm font-bold"
                    style={{ color: PARTY_COLORS[party].primary }}
                  >
                    {party}
                  </span>
                  <span className="text-xs text-stone-500">
                    {rate.period}
                  </span>
                </div>
                <div className="flex gap-3 mb-3 text-xs">
                  <div className="bg-stone-100 rounded px-2 py-1">
                    {t.common.selfClaimed}{" "}
                    <span className="font-mono font-bold">{rate.claimed}%</span>
                  </div>
                  <div className="bg-red-50 text-red-700 rounded px-2 py-1">
                    {t.common.oppositionSays}{" "}
                    <span className="font-mono font-bold">
                      {rate.opposition}%
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {grouped[party].map((p, i) => (
                    <div
                      key={i}
                      className="rounded border border-stone-200 p-2"
                    >
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            p.status === "broken"
                              ? "bg-red-50 text-red-700 border-red-200"
                              : p.status === "dropped"
                                ? "bg-stone-100 text-stone-600"
                                : p.status === "partial"
                                  ? "bg-amber-50 text-amber-700 border-amber-200"
                                  : "bg-blue-50 text-blue-700 border-blue-200"
                          }`}
                        >
                          {p.status} ({p.year})
                        </Badge>
                        <span className="text-sm font-semibold">
                          {p.promise}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{p.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function CandidateSection() {
  const { t } = useI18n();
  const ntk = candidateData.NTK;
  if (!ntk) return null;

  return (
    <Card
      className="border-t-4"
      style={{ borderTopColor: PARTY_COLORS.NTK.primary }}
    >
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.accountability.candidates.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.accountability.candidates.subtitle}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-green-700">
              {ntk.total}
            </p>
            <p className="text-xs text-stone-500 mt-1">{t.common.totalCandidates}</p>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-blue-700">
              {ntk.men}
            </p>
            <p className="text-xs text-stone-500 mt-1">{t.common.men}</p>
          </div>
          <div className="text-center p-3 bg-pink-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-pink-700">
              {ntk.women}
            </p>
            <p className="text-xs text-stone-500 mt-1">{t.common.women}</p>
          </div>
        </div>
        <p className="text-xs font-mono uppercase tracking-wide text-stone-500 mb-2 mt-4">
          {t.accountability.candidates.communityTitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {t.accountability.communityData.map((c) => (
            <div
              key={c.community}
              className="rounded border border-green-200 bg-green-50 p-2.5"
            >
              <p className="text-sm font-semibold text-green-800">
                {c.community}
              </p>
              <p className="text-xs text-stone-600 mt-0.5">{c.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3">
          {t.accountability.candidates.selectionNote}
        </p>
      </CardContent>
    </Card>
  );
}

export function Accountability() {
  return (
    <div className="space-y-6">
      <CandidateSection />
      <CriminalCasesSection />
      <BrokenPromisesSection />
    </div>
  );
}
