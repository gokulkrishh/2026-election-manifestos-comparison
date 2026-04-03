"use client";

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
import { useI18n } from "@/lib/i18n";

export function FreebieComparison() {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-xl">
          {t.freebieComparison.title}
        </CardTitle>
        <p className="text-sm text-stone-500">
          {t.freebieComparison.subtitle}
        </p>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b-2 border-stone-300">
              <TableHead className="w-40 font-semibold text-stone-700">
                {t.freebieComparison.welfareArea}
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
            {t.freebieComparison.rows.map((row, i) => (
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
