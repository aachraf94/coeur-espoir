import { notFound } from "next/navigation";
import { registerToEventAction } from "@/app/(public)/actions";
import { ActionForm } from "@/components/action-form";
import { Card, Field, PageTitle } from "@/components/ui";
import { getEvent } from "@/features/events/service";
import { formatDateTime } from "@/lib/format";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const event = await getEvent((await params).id);
  if (!event) notFound();
  const left = Math.max(0, event.capacity - event._count.registrations);
  const open = left > 0 && event.startsAt > new Date();
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <PageTitle intro={`${formatDateTime(event.startsAt)} · ${event.location}`}>{event.title}</PageTitle>
        <p className="whitespace-pre-line">{event.description}</p>
      </div>
      <Card>
        <h2 className="mb-4 text-xl font-semibold">
          {open ? `S'inscrire (${left} places restantes)` : "Inscriptions fermées"}
        </h2>
        {open && (
          <ActionForm action={registerToEventAction} submitLabel="S'inscrire">
            <input type="hidden" name="eventId" value={event.id} />
            <Field label="Nom complet" name="fullName" autoComplete="name" required maxLength={100} />
            <Field label="E-mail" name="email" type="email" autoComplete="email" required />
            <Field label="Téléphone (facultatif)" name="phone" type="tel" autoComplete="tel" maxLength={20} />
          </ActionForm>
        )}
      </Card>
    </div>
  );
}
