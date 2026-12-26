import type { Metadata } from "next";
import { SignOutButton } from "@/components/auth-forms";
import { ButtonLink, Card, PageTitle } from "@/components/ui";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Mon espace" };

const statusText = {
  PENDING: "Votre demande est en cours d'examen par l'équipe.",
  APPROVED: "Votre compte est actif. Merci pour votre engagement !",
  REJECTED: "Votre demande n'a pas été retenue.",
} as const;

export default async function AccountPage() {
  const user = await requireUser();
  const canManage = user.status === "APPROVED" && user.role !== "VOLUNTEER";
  return (
    <>
      <PageTitle intro={user.email}>Bonjour {user.name}</PageTitle>
      <Card className="mb-6">{statusText[user.status]}</Card>
      <div className="flex flex-wrap gap-4">
        {canManage && <ButtonLink href="/admin">Gérer l&apos;association</ButtonLink>}
        <SignOutButton />
      </div>
    </>
  );
}
