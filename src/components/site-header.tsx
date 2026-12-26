import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

export async function SiteHeader() {
  const user = await getCurrentUser();
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4"
      >
        <Link href="/" className="mr-auto text-xl font-bold text-brand">
          Cœur Espoir
        </Link>
        <Link href={user ? "/espace" : "/connexion"} className="hover:text-brand">
          {user ? "Mon espace" : "Connexion"}
        </Link>
      </nav>
    </header>
  );
}
