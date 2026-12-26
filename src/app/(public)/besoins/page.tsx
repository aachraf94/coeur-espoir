import type { Metadata } from "next";
import { NeedCard } from "@/components/need-card";
import { Empty, PageTitle } from "@/components/ui";
import { listNeeds } from "@/features/needs/service";

export const metadata: Metadata = { title: "Besoins" };

export default async function NeedsPage() {
  const needs = await listNeeds();
  return (
    <>
      <PageTitle intro="Les besoins les plus urgents apparaissent en premier.">Besoins</PageTitle>
      {needs.length === 0 && <Empty>Aucun besoin ouvert pour le moment.</Empty>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {needs.map((need) => (
          <NeedCard key={need.id} need={need} />
        ))}
      </div>
    </>
  );
}
