"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const solid = pathname !== "/" || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={cn(
          "fixed inset-x-0 top-0 z-[100] border-b transition-[background-color,box-shadow,border-color] duration-[550ms] ease-out",
          solid
            ? "border-emerald/10 bg-cream/86 shadow-[0_1px_0_rgba(11,107,83,0.08),0_20px_44px_-34px_rgba(10,59,46,0.7)] backdrop-blur-[18px] backdrop-saturate-130"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[74px] max-w-[1300px] items-center justify-between gap-5 px-[clamp(18px,4vw,46px)]">
          <Link
            href="/"
            aria-label="Café Wink — home"
            className="flex items-baseline gap-[3px] rounded-lg px-1 py-1.5"
          >
            <span
              className={cn(
                "font-script text-[29px] leading-none transition-colors duration-[550ms]",
                solid ? "text-emerald" : "text-white"
              )}
            >
              Café
            </span>
            <span className="font-script text-[29px] leading-none text-gold">Wink</span>
          </Link>

          <div className="hidden items-center gap-8 min-[981px]:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-px py-[7px] font-sans text-[13px] font-semibold leading-none tracking-[0.03em] transition-[color,opacity] duration-300",
                    solid ? "text-ink" : "text-white",
                    active ? "opacity-100" : "opacity-[0.82] hover:opacity-100"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-[1.5px] bg-gold transition-[width] duration-[350ms] ease-out",
                      active ? "w-full" : "w-0"
                    )}
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/reservations"
              className="rounded-full bg-gold px-[22px] py-3 font-sans text-xs font-bold uppercase leading-none tracking-[0.1em] text-white shadow-[0_10px_24px_-12px_rgba(168,134,63,0.8)] transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(168,134,63,0.9)] max-[620px]:hidden"
            >
              Book a Table
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-xl border transition-colors max-[980px]:inline-flex",
                solid ? "border-emerald/16 bg-emerald/8" : "border-white/30 bg-white/14"
              )}
            >
              <span className="relative block h-3 w-[19px]">
                {[0, 5, 10].map((top) => (
                  <span
                    key={top}
                    className={cn(
                      "absolute left-0 h-[1.8px] w-full rounded-sm transition-colors",
                      solid ? "bg-ink" : "bg-white"
                    )}
                    style={{ top }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-x-0 top-[74px] z-[95] border-b border-line bg-cream/97 shadow-[0_30px_60px_-30px_rgba(10,59,46,0.4)] backdrop-blur-[18px]"
          >
            <div className="flex flex-col px-[22px] pb-[22px] pt-3.5">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "px-1 py-[15px] text-left font-sans text-base font-semibold leading-none text-ink",
                    index < NAV_LINKS.length - 1 && "border-b border-line"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/reservations"
                onClick={closeMenu}
                className="mt-4 rounded-full bg-emerald p-4 text-center font-sans text-[13px] font-bold uppercase leading-none tracking-[0.1em] text-white"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
