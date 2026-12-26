import { formatDateTime } from "@/lib/format";
import { ButtonLink, Card } from "./ui";

type Props = {
  event: {
    id: string;
    title: string;
    location: string;
    startsAt: Date;
    capacity: number;
    _count: { registrations: number };
  };
};

export function EventCard({ event }: Props) {
  const left = Math.max(0, event.capacity - event._count.registrations);
  return (
    <Card className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold">{event.title}</h3>
      <p className="grow text-slate-600">
        {formatDateTime(event.startsAt)} · {event.location}
      </p>
      <p className="text-sm">{left > 0 ? `${left} places restantes` : "Complet"}</p>
      <ButtonLink secondary href={`/evenements/${event.id}`}>
        Voir l&apos;événement
      </ButtonLink>
    </Card>
  );
}
