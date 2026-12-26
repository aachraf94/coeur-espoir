import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

const links = [
  ["/besoins", "Besoins"],
  ["/evenements", "Événements"],
  ["/impact", "Impact"],
  ["/blog", "Blog"],
] as const;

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
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="hover:text-brand">
            {label}
          </Link>
        ))}
        <Link href={user ? "/espace" : "/connexion"} className="hover:text-brand">
          {user ? "Mon espace" : "Connexion"}
        </Link>
        <Link href="/don" className="rounded-lg bg-accent px-4 py-2 font-medium text-white hover:bg-accent-dark">
          Faire un don
        </Link>
      </nav>
    </header>
  );
}
