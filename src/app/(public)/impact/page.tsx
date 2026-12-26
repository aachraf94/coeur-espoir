import type { Metadata } from "next";
import { Card, Empty, PageTitle } from "@/components/ui";
import { getImpact } from "@/features/impact/service";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = { title: "Impact" };

const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

export default async function ImpactPage() {
  const impact = await getImpact();
  const highest = Math.max(1, ...impact.monthly.map((row) => row.total));
  const figures: [string, string | number][] = [
    ["Montant collecté", formatMoney(impact.moneyRaised)],
    ["Dons confirmés", impact.donations],
    ["Besoins couverts", impact.needsFulfilled],
    ["Membres et bénévoles", impact.volunteers],
    ["Inscriptions aux événements", impact.participants],
  ];
  return (
    <>
      <PageTitle intro="Seuls les dons confirmés à la réception sont comptés.">Notre impact</PageTitle>
      <dl className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {figures.map(([label, value]) => (
          <Card key={label}>
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 text-2xl font-bold">{value}</dd>
          </Card>
        ))}
      </dl>
      <h2 className="mb-4 text-2xl font-bold">Dons financiers sur 12 mois</h2>
      {impact.monthly.length === 0 ? (
        <Empty>Aucun don financier confirmé sur la période.</Empty>
      ) : (
        <Card>
          <ul className="space-y-3">
            {impact.monthly.map((row) => (
              <li key={row.month} className="grid grid-cols-[9rem_1fr_7rem] items-center gap-3">
                <span>{monthName.format(new Date(`${row.month}-01`))}</span>
                <span
                  aria-hidden
                  className="h-4 rounded bg-brand"
                  style={{ width: `${(row.total / highest) * 100}%` }}
                />
                <span className="text-right font-medium">{formatMoney(row.total)}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
