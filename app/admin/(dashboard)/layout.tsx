import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarCheck, LayoutDashboard, Mail, Users } from "lucide-react";
import { getSession } from "@/lib/auth/session";
import { logout } from "@/lib/actions/auth";
import { AdminNavLink } from "@/components/admin/nav-link";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Café Wink Admin" },
  robots: { index: false, follow: false },
};

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservations", label: "Reservations", icon: CalendarCheck },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/subscribers", label: "Newsletter", icon: Users },
] as const;

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-cream-2/60">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col bg-gradient-to-b from-[#0a3b2e] to-[#072b21] max-[900px]:w-[72px]">
        <Link href="/admin" className="flex items-baseline gap-1 px-6 py-6 max-[900px]:px-4">
          <span className="font-script text-[26px] leading-none text-white max-[900px]:text-xl">
            Café
          </span>
          <span className="font-script text-[26px] leading-none text-gold-2 max-[900px]:hidden">
            Wink
          </span>
        </Link>
        <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => (
            <AdminNavLink key={item.href} href={item.href} label={item.label}>
              <item.icon size={18} aria-hidden />
            </AdminNavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="truncate font-sans text-[13px] font-semibold text-white max-[900px]:hidden">
            {session.name}
          </div>
          <div className="truncate font-sans text-[11px] text-white/50 max-[900px]:hidden">
            {session.email} · {session.role.toLowerCase()}
          </div>
          <form action={logout} className="mt-3">
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full border border-white/20 px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-white/80 transition-colors hover:bg-white/10 max-[900px]:px-2"
            >
              <span className="max-[900px]:hidden">Sign out</span>
              <span className="hidden max-[900px]:inline">⏻</span>
            </button>
          </form>
        </div>
      </aside>
      <div className="ml-[240px] flex-1 px-[clamp(20px,3vw,40px)] py-8 max-[900px]:ml-[72px]">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            Café Wink · Admin
          </div>
          <Link
            href="/"
            className="rounded-full border border-line bg-white px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-emerald transition-colors hover:bg-cream"
          >
            View site ↗
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
