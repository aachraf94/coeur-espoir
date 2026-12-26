import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/components/auth-forms";
import { Card, PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Connexion" };

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-md">
      <PageTitle>Connexion</PageTitle>
      <Card>
        <SignInForm />
      </Card>
      <p className="mt-4 text-center">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-brand underline">
          Devenir bénévole
        </Link>
      </p>
    </div>
  );
}
