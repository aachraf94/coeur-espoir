import { EventCard } from "@/components/event-card";
import { NeedCard } from "@/components/need-card";
import { ButtonLink, Empty } from "@/components/ui";
import { listUpcomingEvents } from "@/features/events/service";
import { getImpact } from "@/features/impact/service";
import { listNeeds } from "@/features/needs/service";
import { formatMoney } from "@/lib/format";

export default async function HomePage() {
  const [needs, events, impact] = await Promise.all([listNeeds(), listUpcomingEvents(3), getImpact()]);
  return (
    <div className="space-y-16">
      <section className="rounded-2xl bg-sand px-6 py-14 text-center">
        <h1 className="text-4xl font-bold">Chaque geste redonne de l&apos;espoir</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg">
          Découvrez les besoins du moment, participez à nos événements et suivez l&apos;impact réel des dons.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/don">Faire un don</ButtonLink>
          <ButtonLink secondary href="/inscription">
            Devenir bénévole
          </ButtonLink>
        </div>
        <p className="mt-8 font-medium">
          {formatMoney(impact.moneyRaised)} collectés · {impact.donations} dons confirmés · {impact.needsOpen} besoins
          ouverts
        </p>
      </section>
      <section>
        <h2 className="mb-6 text-2xl font-bold">Besoins prioritaires</h2>
        {needs.length === 0 && <Empty>Aucun besoin ouvert pour le moment.</Empty>}
        <div className="grid gap-6 md:grid-cols-3">
          {needs.slice(0, 3).map((need) => (
            <NeedCard key={need.id} need={need} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-6 text-2xl font-bold">Prochains événements</h2>
        {events.length === 0 && <Empty>Aucun événement prévu pour le moment.</Empty>}
        <div className="grid gap-6 md:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
