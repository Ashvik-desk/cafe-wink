"use client";

import { useState } from "react";
import { VegDot } from "@/components/ui/veg-dot";
import { formatPrice, MENU_SECTIONS } from "@/constants/menu";
import { cn } from "@/lib/utils";

const LEGEND = [
  { type: "veg", label: "Vegetarian" },
  { type: "egg", label: "Contains egg" },
  { type: "nonveg", label: "Non-vegetarian" },
] as const;

export function MenuExplorer() {
  const [activeId, setActiveId] = useState(MENU_SECTIONS[0]?.id ?? "breakfast");
  const section = MENU_SECTIONS.find((item) => item.id === activeId) ?? MENU_SECTIONS[0];

  if (!section) return null;

  return (
    <>
      <div className="sticky top-[74px] z-50 border-b border-line bg-cream/90 shadow-[0_14px_30px_-26px_rgba(10,59,46,0.6)] backdrop-blur-[16px] backdrop-saturate-130">
        <div className="mx-auto max-w-[1220px] px-[clamp(14px,4vw,64px)]">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex gap-2 overflow-x-auto py-3.5"
          >
            {MENU_SECTIONS.map((item) => {
              const active = item.id === section.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "flex-none cursor-pointer whitespace-nowrap rounded-full border-[1.5px] px-5 py-[11px] font-sans text-[13px] font-semibold leading-none tracking-[0.02em] transition-[background-color,color,border-color,box-shadow] duration-[350ms]",
                    active
                      ? "border-emerald bg-emerald text-white shadow-[0_10px_22px_-12px_rgba(11,107,83,0.6)]"
                      : "border-line bg-transparent text-ink-2 hover:border-emerald/40"
                  )}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="relative bg-cream px-[clamp(22px,5vw,64px)] pb-[clamp(70px,10vw,120px)] pt-[clamp(44px,6vw,74px)]">
        <div className="mx-auto max-w-[1220px]">
          <div key={section.id} className="animate-cw-fade-up">
            <div className="mb-[34px] flex flex-wrap items-end justify-between gap-4 border-b border-line pb-[22px]">
              <div>
                <div className="font-script text-[30px] leading-[0.9] text-gold-deep">
                  {section.kicker}
                </div>
                <h2 className="mt-1.5 font-serif text-[clamp(1.8rem,3.6vw,2.7rem)] font-bold leading-none text-ink">
                  {section.title}
                </h2>
              </div>
              <div className="max-w-[40ch] text-right font-sans text-[13px] font-medium leading-[1.4] text-muted">
                {section.note}
              </div>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-x-[34px] gap-y-3.5 max-[400px]:grid-cols-1">
              {section.items.map((item) => (
                <article
                  key={item.name}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-white px-[22px] py-5 shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)] transition-[transform,box-shadow,border-color] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-emerald/28 hover:shadow-[0_34px_60px_-40px_rgba(10,59,46,0.5)]"
                >
                  <VegDot type={item.veg} className="mt-[5px]" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-[1.22rem] font-semibold leading-[1.25] text-ink">
                        {item.name}
                      </h3>
                      <span
                        aria-hidden
                        className="flex-1 -translate-y-[5px] border-b border-dotted border-emerald/28"
                      />
                      <span className="flex-none font-sans text-[15px] font-bold leading-none text-gold-deep">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-[13.5px] leading-[1.6] text-ink-2">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-11 flex flex-wrap items-center justify-center gap-[22px] rounded-2xl border border-dashed border-line bg-cream-2 p-[22px]">
              {LEGEND.map((entry) => (
                <div
                  key={entry.type}
                  className="flex items-center gap-[9px] font-sans text-[12.5px] font-semibold leading-none text-ink-2"
                >
                  <VegDot type={entry.type} size={15} />
                  {entry.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
