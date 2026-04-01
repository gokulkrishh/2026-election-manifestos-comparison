import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PARTY_COLORS } from "@/data/categories";

type FreebieRow = {
  area: string;
  dmk: string;
  aiadmk: string;
  ntk: string;
};

const freebieRows: FreebieRow[] = [
  {
    area: "Monthly Cash Transfer",
    dmk: "Rs. 2,000/mo to 1.31cr women (doubled from Rs. 1,000)",
    aiadmk: "Rs. 2,000/mo to ALL 2cr families",
    ntk: "No direct cash transfer — focus on revenue redistribution",
  },
  {
    area: "One-Time Cash Relief",
    dmk: "Rs. 2,000 summer bonus for women",
    aiadmk: "Rs. 10,000 per household + Rs. 1,000 Pongal bonus",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Free Vehicles",
    dmk: "Rs. 1.5L EV auto-rickshaw subsidy",
    aiadmk: "5 lakh free two-wheelers for women",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Free Food / Ration",
    dmk: "Free breakfast for 19.34L children",
    aiadmk: "3 kg free rice/year to BPL families",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Free Appliances / Goods",
    dmk: "—",
    aiadmk: "Free refrigerators (2.22cr families) + sewing machines",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Pension Increases",
    dmk: "Rs. 2,000/mo elderly, Rs. 2,500 disabled, Rs. 7,500 journalists",
    aiadmk: "Rs. 2,000/mo elderly/disabled/widows, Rs. 2,500 fishers",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Free Electricity",
    dmk: "Free connections for 2L farmers",
    aiadmk: "Increased free units: 450 (hand), 1400 (power spinners)",
    ntk: "Geothermal + solar + wind (Iceland model)",
  },
  {
    area: "Free Housing",
    dmk: "Kalaignar Kanavu Illam + SC/ST housing",
    aiadmk: "Makka Aiyam — free houses for all homeless",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Free Transport",
    dmk: "Free bus travel for women",
    aiadmk: "Rs. 1,000/yr bus pass subsidy",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
  {
    area: "Water as Right",
    dmk: "20,000 water bodies restored",
    aiadmk: "Desalination plants + mega irrigation",
    ntk: "Water as fundamental right: 46L/day by 2030, 96L by 2050",
  },
  {
    area: "Work Guarantee",
    dmk: "—",
    aiadmk: "100 → 150 days MGNREGA",
    ntk: "Against freebies — believes handouts create debt & dependency",
  },
];

export function FreebieComparison() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          Freebie-by-Freebie Comparison
        </CardTitle>
        <p className="text-sm text-stone-500">
          Side-by-side comparison of direct freebies and cash transfers promised
          by each party.
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b-2 border-stone-300">
              <TableHead className="w-40 font-semibold text-stone-700">
                Welfare Area
              </TableHead>
              <TableHead
                className="font-bold"
                style={{ color: PARTY_COLORS.DMK.primary }}
              >
                DMK
              </TableHead>
              <TableHead
                className="font-bold"
                style={{ color: PARTY_COLORS.AIADMK.primary }}
              >
                AIADMK
              </TableHead>
              <TableHead
                className="font-bold"
                style={{ color: PARTY_COLORS.NTK.primary }}
              >
                NTK
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {freebieRows.map((row, i) => (
              <TableRow
                key={row.area}
                className={i % 2 === 0 ? "bg-stone-50/50" : ""}
              >
                <TableCell className="font-medium text-sm text-stone-700 align-top">
                  {row.area}
                </TableCell>
                <TableCell className="text-sm text-stone-600 align-top">
                  {row.dmk}
                </TableCell>
                <TableCell className="text-sm text-stone-600 align-top">
                  {row.aiadmk}
                </TableCell>
                <TableCell className="text-sm text-stone-600 align-top">
                  {row.ntk}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
