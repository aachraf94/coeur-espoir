import Link from "next/link";
import { requireRole } from "@/lib/session";

const links = [
  { href: "/admin", label: "Tableau de bord" },
  { href: "/admin/besoins", label: "Besoins" },
  { href: "/admin/evenements", label: "Événements" },
  { href: "/admin/stock", label: "Stock" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/dons", label: "Dons", adminOnly: true },
  { href: "/admin/membres", label: "Membres", adminOnly: true },
];

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await requireRole("ADMIN", "MEMBER");
  return (
    <div className="grid gap-8 md:grid-cols-[12rem_1fr]">
      <nav aria-label="Gestion" className="flex flex-wrap content-start gap-2 md:flex-col">
        {links
          .filter((link) => !link.adminOnly || user.role === "ADMIN")
          .map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-3 py-2 hover:bg-sand">
              {link.label}
            </Link>
          ))}
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
