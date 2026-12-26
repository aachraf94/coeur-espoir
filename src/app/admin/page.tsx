import { Card, PageTitle } from "@/components/ui";
import { getImpact } from "@/features/impact/service";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/format";
import { requireRole } from "@/lib/session";

export default async function AdminPage() {
  await requireRole("ADMIN", "MEMBER");
  const [impact, pendingMembers, pendingDonations] = await Promise.all([
    getImpact(),
    db.user.count({ where: { status: "PENDING" } }),
    db.donation.count({ where: { status: "PLEDGED" } }),
  ]);
  const figures: [string, string | number][] = [
    ["Demandes à examiner", pendingMembers],
    ["Dons à confirmer", pendingDonations],
    ["Besoins ouverts", impact.needsOpen],
    ["Montant collecté", formatMoney(impact.moneyRaised)],
  ];
  return (
    <>
      <PageTitle>Tableau de bord</PageTitle>
      <dl className="grid gap-4 sm:grid-cols-2">
        {figures.map(([label, value]) => (
          <Card key={label}>
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 text-2xl font-bold">{value}</dd>
          </Card>
        ))}
      </dl>
    </>
  );
}
