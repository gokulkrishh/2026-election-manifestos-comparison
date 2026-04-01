import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARTY_COLORS, type PartyKey } from "@/data/categories";

type Highlight = {
  label: string;
  text: string;
  type: "unique" | "bold" | "concern";
};

const highlights: Record<PartyKey, Highlight[]> = {
  DMK: [
    {
      label: "Biggest Bet",
      text: "Rs. 2,000/month to 1.31 crore women (doubled from Rs. 1,000) — costs ~Rs. 31,000 crore/year while TN is already Rs. 10 lakh crore in debt.",
      type: "bold",
    },
    {
      label: "Temple Politics",
      text: "Rs. 8,100 crore for temple restoration — a strategic counter to BJP's temple narrative in Tamil Nadu.",
      type: "unique",
    },
    {
      label: "Fiscal Risk",
      text: "Total recurring promises consume ~22% of the state budget. Requires sustained 15%+ revenue growth to be sustainable.",
      type: "concern",
    },
    {
      label: "Continuity Play",
      text: "Most schemes are enhancements of existing programs — lower implementation risk than new schemes.",
      type: "unique",
    },
  ],
  AIADMK: [
    {
      label: "Universal Populism",
      text: "Rs. 2,000/month to ALL families regardless of income — universal basic income in spirit. No other major party has proposed this.",
      type: "bold",
    },
    {
      label: "Goods Over Cash",
      text: "Unique in offering physical goods: 5L two-wheelers, fridges, kitchen utilities, sewing machines, auto-rickshaws.",
      type: "unique",
    },
    {
      label: "Year-One Shock",
      text: "One-time costs (Rs. 10K relief + two-wheelers + kitchen items + fridges) could total Rs. 28,000 crore in the first year alone.",
      type: "concern",
    },
    {
      label: "Healthcare Push",
      text: "2,000 new PHCs + cancer machines in all districts + free IVF — most aggressive healthcare expansion.",
      type: "unique",
    },
  ],
  NTK: [
    {
      label: "Zero Freebies",
      text: "Only party that explicitly rejects freebie culture. No mixers, grinders, cash handouts. Believes freebies create dependency and push the state into crushing debt.",
      type: "bold",
    },
    {
      label: "Clean Candidates",
      text: "234 candidates: 117 men, 117 women. SC/ST in general seats. 6 Brahmins, Dalits in unreserved seats, tribals represented. 50-50 gender parity — no other party comes close.",
      type: "unique",
    },
    {
      label: "Self-Reliant Economy",
      text: "Palm tree economy (5.10 cr palmyra trees), milk/dairy economy, local manufacturing. Jobs over handouts. Anti-sand mafia, protect natural resources.",
      type: "unique",
    },
    {
      label: "462-Page Vision",
      text: "49 chapters covering everything from agriculture to cinema to animal welfare. 5 capital cities, water as right, anti-corruption governance, police reform.",
      type: "bold",
    },
  ],
};

const typeStyles = {
  bold: "bg-blue-50 border-blue-200 text-blue-700",
  unique: "bg-violet-50 border-violet-200 text-violet-700",
  concern: "bg-red-50 border-red-200 text-red-700",
};

const typeLabels = {
  bold: "Key Promise",
  unique: "Unique",
  concern: "Risk",
};

export function KeyHighlights() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-2xl font-bold mb-1">
          Key Highlights & Risks
        </h3>
        <p className="text-sm text-stone-500">
          Notable promises, unique approaches, and fiscal risks for each party.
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
              {highlights[party].map((h, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`text-xs ${typeStyles[h.type]}`}
                    >
                      {typeLabels[h.type]}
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
