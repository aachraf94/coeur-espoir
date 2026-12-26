import type { Metadata } from "next";
import { pledgeDonationAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Empty, Field, PageTitle, Select, TextArea } from "@/components/ui";
import { listNeeds } from "@/features/needs/service";

export const metadata: Metadata = { title: "Faire un don" };

function DonorFields() {
  return (
    <>
      <Field label="Nom complet" name="donorName" autoComplete="name" required maxLength={100} />
      <Field label="E-mail" name="donorEmail" type="email" autoComplete="email" required />
      <TextArea label="Message (facultatif)" name="message" maxLength={500} />
    </>
  );
}

export default async function DonationPage({ searchParams }: { searchParams: Promise<{ besoin?: string }> }) {
  const [needs, { besoin }] = await Promise.all([listNeeds(), searchParams]);
  const selected = needs.find((need) => need.id === besoin)?.id;
  return (
    <>
      <PageTitle intro="Vous faites une promesse de don : aucun paiement n'est demandé en ligne. L'association la confirme à la réception.">
        Faire un don
      </PageTitle>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-xl font-semibold">Don en nature</h2>
          {needs.length === 0 ? (
            <Empty>Aucun besoin ouvert pour le moment.</Empty>
          ) : (
            <ActionForm action={pledgeDonationAction} submitLabel="Promettre ce don">
              <input type="hidden" name="type" value="IN_KIND" />
              <Select
                label="Besoin"
                name="needId"
                defaultValue={selected}
                options={needs.map((need) => [need.id, `${need.title} (${need.unit})`])}
              />
              <Field label="Quantité" name="quantity" type="number" min={1} step={1} required />
              <DonorFields />
            </ActionForm>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 text-xl font-semibold">Don financier</h2>
          <ActionForm action={pledgeDonationAction} submitLabel="Promettre ce don">
            <input type="hidden" name="type" value="MONEY" />
            <Field label="Montant (DA)" name="amount" type="number" min={100} step="0.01" required />
            <DonorFields />
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
