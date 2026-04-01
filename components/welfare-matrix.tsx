import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PARTY_COLORS } from "@/data/categories";

type WelfareRow = {
  area: string;
  dmk: { approach: string; strength: "strong" | "moderate" | "weak" | "none" };
  aiadmk: {
    approach: string;
    strength: "strong" | "moderate" | "weak" | "none";
  };
  ntk: { approach: string; strength: "strong" | "moderate" | "weak" | "none" };
};

const welfareMatrix: WelfareRow[] = [
  {
    area: "Women",
    dmk: { approach: "Rs. 2K/mo cash (~Rs. 31,000 cr/yr debt)", strength: "moderate" },
    aiadmk: { approach: "Free two-wheelers + housing (creates dependency)", strength: "moderate" },
    ntk: { approach: "50-50 candidates + economic self-reliance + govt procurement", strength: "strong" },
  },
  {
    area: "Farmers",
    dmk: { approach: "Price support + crop insurance + irrigation", strength: "moderate" },
    aiadmk: { approach: "Fixed procurement + GST reduction", strength: "moderate" },
    ntk: { approach: "Farmer sets own price + cold storage + natural farming + 261 TMC water", strength: "strong" },
  },
  {
    area: "Jobs",
    dmk: { approach: "50L jobs target (vague — how?)", strength: "weak" },
    aiadmk: { approach: "150-day MGNREGA (temporary labor)", strength: "weak" },
    ntk: { approach: "85% local jobs + land-based industries + skill centers every block", strength: "strong" },
  },
  {
    area: "Students",
    dmk: { approach: "Free breakfast + skill training + R&D fund", strength: "moderate" },
    aiadmk: { approach: "STEM centers + stipends + intl partnerships", strength: "moderate" },
    ntk: { approach: "Knowledge Capital + vocational training every block + Tamil medium quality", strength: "strong" },
  },
  {
    area: "Healthcare",
    dmk: { approach: "Mobile clinics + CM insurance + diagnostics", strength: "moderate" },
    aiadmk: { approach: "2K health centers + free IVF + cancer machines", strength: "moderate" },
    ntk: { approach: "Siddha + modern medicine + drug/alcohol eradication", strength: "moderate" },
  },
  {
    area: "Fishers",
    dmk: { approach: "Rs. 12K ban relief (cash)", strength: "moderate" },
    aiadmk: { approach: "Rs. 25L widow comp + Rs. 2.5K pension", strength: "moderate" },
    ntk: { approach: "Port/maritime development — long-term livelihood", strength: "strong" },
  },
  {
    area: "Anti-Corruption",
    dmk: { approach: "75% MLAs have criminal cases. 27 custodial deaths.", strength: "none" },
    aiadmk: { approach: "Sasikala convicted. Palaniswami relative raided.", strength: "weak" },
    ntk: { approach: "Zero cases. Clean candidates. Anti-corruption governance.", strength: "strong" },
  },
  {
    area: "State Debt",
    dmk: { approach: "Rs. 4L cr new debt. Freebies add Rs. 1L cr/yr.", strength: "none" },
    aiadmk: { approach: "Universal cash + goods = Rs. 1.2L cr year-one cost", strength: "none" },
    ntk: { approach: "ZERO freebies. Revenue-generating economy. No new debt.", strength: "strong" },
  },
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
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Approach Comparison Matrix
        </CardTitle>
        <p className="text-sm text-stone-500">
          How each party approaches key areas. Note: &quot;strong on freebies&quot; is
          not the same as &quot;strong governance&quot; — TN is Rs. 10 lakh crore in debt, Rs. 4 lakh crore from DMK alone.{" "}
          <span className="font-mono">{"\u25CF\u25CF\u25CF"}</span> = strong,{" "}
          <span className="font-mono">{"\u25CF\u25CF\u25CB"}</span> = moderate,{" "}
          <span className="font-mono">{"\u25CF\u25CB\u25CB"}</span> = weak,{" "}
          <span className="font-mono">{"\u25CB\u25CB\u25CB"}</span> = not addressed.
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="grid gap-3">
          {/* Header */}
          <div className="grid grid-cols-4 gap-3 pb-2 border-b-2 border-stone-300">
            <div className="text-sm font-semibold text-stone-700">
              Welfare Area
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
          {welfareMatrix.map((row) => (
            <div
              key={row.area}
              className="grid grid-cols-4 gap-3 items-stretch"
            >
              <div className="flex items-center text-sm font-medium text-stone-700">
                {row.area}
              </div>
              {(
                [
                  ["dmk", row.dmk],
                  ["aiadmk", row.aiadmk],
                  ["ntk", row.ntk],
                ] as const
              ).map(([key, cell]) => (
                <div
                  key={key}
                  className={`rounded-md border p-2.5 ${strengthColors[cell.strength]}`}
                >
                  <div className="text-xs font-mono mb-1">
                    {strengthDots[cell.strength]}
                  </div>
                  <p className="text-xs leading-snug">{cell.approach}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
