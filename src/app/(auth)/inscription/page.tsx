import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth-forms";
import { Card, PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Devenir bénévole" };

export default function SignUpPage() {
  return (
    <div className="mx-auto max-w-md">
      <PageTitle intro="Votre demande est examinée par l'équipe avant l'activation du compte.">
        Devenir bénévole
      </PageTitle>
      <Card>
        <SignUpForm />
      </Card>
    </div>
  );
}
