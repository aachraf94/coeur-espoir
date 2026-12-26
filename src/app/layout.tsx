import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cœur Espoir", template: "%s · Cœur Espoir" },
  description: "Plateforme libre pour les associations : besoins, dons, événements, bénévoles et impact.",
};

// Pages read the session and live data, so nothing is prerendered at build time.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl grow px-4 py-10">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-600">
          Projet libre de démonstration. La Fondation Cœur Espoir est fictive : aucun paiement n&apos;est encaissé.
        </footer>
      </body>
    </html>
  );
}
