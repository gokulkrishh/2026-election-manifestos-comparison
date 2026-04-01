import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARTY_COLORS, type PartyKey } from "@/data/categories";
import {
  criminalRecords,
  brokenPromises,
  fulfillmentRates,
  candidateData,
  ntkCommunityRepresentation,
} from "@/data/governance";

function CriminalCasesSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Criminal Cases Against MLAs
        </CardTitle>
        <p className="text-sm text-stone-500">
          Association for Democratic Reforms (ADR) data. 62% of all TN MLAs have
          criminal cases.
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
                    ? `${record.totalMLAsWithCases} of ${record.totalMLAs} MLAs with cases`
                    : record.source}
                </p>
                {record.totalCases > 0 && (
                  <div className="mt-2 space-y-1 text-xs text-stone-600">
                    <p>
                      Total cases:{" "}
                      <span className="font-mono font-bold">
                        {record.totalCases.toLocaleString()}
                      </span>
                    </p>
                    {record.seriousCharges > 0 && (
                      <p>
                        Serious charges:{" "}
                        <span className="font-mono font-bold text-red-700">
                          {record.seriousCharges}
                        </span>
                      </p>
                    )}
                    {record.murderCharges > 0 && (
                      <p>
                        Murder charges:{" "}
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

// Corruption section removed — user decided not to name individual politicians

function BrokenPromisesSection() {
  const grouped = {
    DMK: brokenPromises.filter((p) => p.party === "DMK"),
    AIADMK: brokenPromises.filter((p) => p.party === "AIADMK"),
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Broken & Repeated Promises
        </CardTitle>
        <p className="text-sm text-stone-500">
          Promises from past elections that were never fulfilled or quietly
          dropped. NTK has no prior track record (first major election).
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
                    Self-claimed:{" "}
                    <span className="font-mono font-bold">{rate.claimed}%</span>
                  </div>
                  <div className="bg-red-50 text-red-700 rounded px-2 py-1">
                    Opposition says:{" "}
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
  const ntk = candidateData.NTK;
  if (!ntk) return null;

  return (
    <Card
      className="border-t-4"
      style={{ borderTopColor: PARTY_COLORS.NTK.primary }}
    >
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Candidate Representation — NTK
        </CardTitle>
        <p className="text-sm text-stone-500">
          Only party with announced full candidate list. DMK and AIADMK data not
          yet available.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-green-700">
              {ntk.total}
            </p>
            <p className="text-xs text-stone-500 mt-1">Total Candidates</p>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-blue-700">
              {ntk.men}
            </p>
            <p className="text-xs text-stone-500 mt-1">Men</p>
          </div>
          <div className="text-center p-3 bg-pink-50 rounded-lg">
            <p className="font-mono text-3xl font-bold text-pink-700">
              {ntk.women}
            </p>
            <p className="text-xs text-stone-500 mt-1">Women</p>
          </div>
        </div>
        <p className="text-xs font-mono uppercase tracking-wide text-stone-500 mb-2 mt-4">
          Community-wise Social Representation
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ntkCommunityRepresentation.map((c) => (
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
          Selection based on social representation, not caste dominance — giving
          voice to communities traditionally ignored by Dravidian parties.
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
