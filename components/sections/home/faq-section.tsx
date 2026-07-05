"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";
import { FAQS } from "@/constants/content";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  return (
    <section className="relative bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[820px]">
        <Reveal y={20} className="mb-11 text-center">
          <SectionKicker lines="both">Good to Know</SectionKicker>
          <h2 className="mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] text-ink">
            Questions, answered
          </h2>
        </Reveal>
        <div className="flex flex-col gap-3.5">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={faq.q} y={18} duration={0.6} delay={index * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300",
                    open
                      ? "border-emerald/32 shadow-[0_24px_46px_-30px_rgba(10,59,46,0.4)]"
                      : "border-line"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-[26px] py-[22px] text-left"
                  >
                    <span className="font-sans text-[16.5px] font-semibold leading-[1.4] text-ink">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "inline-flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full text-lg transition-[transform,background-color,color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        open ? "rotate-[135deg] bg-emerald text-white" : "bg-cream-2 text-emerald"
                      )}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-[26px] pb-6 font-sans text-[15px] leading-[1.7] text-ink-2">
                          {faq.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
