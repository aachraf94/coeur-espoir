import type { Metadata } from "next";
import { EventCard } from "@/components/event-card";
import { Empty, PageTitle } from "@/components/ui";
import { listUpcomingEvents } from "@/features/events/service";

export const metadata: Metadata = { title: "Événements" };

export default async function EventsPage() {
  const events = await listUpcomingEvents();
  return (
    <>
      <PageTitle intro="Collectes, repas et actions de terrain.">Événements</PageTitle>
      {events.length === 0 && <Empty>Aucun événement prévu pour le moment.</Empty>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </>
  );
}
