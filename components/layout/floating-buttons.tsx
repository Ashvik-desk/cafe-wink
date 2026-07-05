"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function FloatingButtons() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <>
      {pathname !== "/reservations" ? (
        <Link
          href="/reservations"
          aria-label="Reserve a table"
          className="fixed bottom-[22px] right-[22px] z-[90] inline-flex animate-cw-float items-center gap-[9px] overflow-hidden rounded-full bg-emerald px-[22px] py-[15px] font-sans text-xs font-bold uppercase leading-none tracking-[0.08em] text-white shadow-[0_18px_40px_-14px_rgba(11,107,83,0.9)] transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:scale-[1.03]"
        >
          <span className="h-2 w-2 animate-cw-pulse rounded-full bg-[#7bd07b]" />
          Reserve
        </Link>
      ) : null}

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-[92px] right-[22px] z-[90] flex h-[46px] w-[46px] items-center justify-center rounded-full border border-line bg-cream/90 text-emerald shadow-[0_14px_30px_-14px_rgba(10,59,46,0.5)] backdrop-blur-[10px] transition-[opacity,transform] duration-400",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <span className="-mt-0.5 text-[19px] leading-none">↑</span>
      </button>

      {whatsappNumber ? (
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-[22px] left-[22px] z-[90] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_18px_40px_-14px_rgba(37,211,102,0.7)] transition-transform duration-400 hover:-translate-y-[3px]"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 01-2-1.2 7.4 7.4 0 01-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 3 4.6 4.2.6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z" />
          </svg>
        </a>
      ) : null}
    </>
  );
}
