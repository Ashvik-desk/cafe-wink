"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface AdminNavLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export function AdminNavLink({ href, label, children }: AdminNavLinkProps) {
  const pathname = usePathname();
  const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3.5 py-3 font-sans text-[13.5px] font-semibold transition-colors max-[900px]:justify-center max-[900px]:px-2",
        active ? "bg-white/12 text-white" : "text-white/60 hover:bg-white/6 hover:text-white"
      )}
    >
      {children}
      <span className="max-[900px]:hidden">{label}</span>
    </Link>
  );
}
