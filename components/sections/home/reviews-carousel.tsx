"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/animations/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";
import { REVIEWS } from "@/constants/content";
import { cn } from "@/lib/utils";

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index] ?? REVIEWS[0];

  const go = (delta: number) => {
    setIndex((current) => (current + delta + REVIEWS.length) % REVIEWS.length);
  };

  if (!review) return null;

  return (
    <section
      className="relative overflow-hidden px-[clamp(22px,5vw,64px)] py-[clamp(70px,9vw,130px)]"
      style={{ background: "linear-gradient(160deg, #0d5744, #072b21)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[30px] -top-10 select-none font-serif text-[clamp(180px,30vw,420px)] leading-[0.7] text-white/[0.045]"
      >
        “
      </div>
      <div className="relative mx-auto max-w-[900px] text-center">
        <Reveal y={20}>
          <SectionKicker tone="light" lines="both">
            Kind Words
          </SectionKicker>
          <h2 className="mb-[46px] mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] text-white">
            Loved across Delhi
          </h2>
        </Reveal>
        <div className="relative rounded-[26px] border border-white/18 bg-white/8 p-[clamp(32px,5vw,58px)] shadow-[0_40px_80px_-44px_rgba(0,0,0,0.6)] backdrop-blur-[18px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-[22px] flex justify-center gap-[5px]" aria-hidden>
                {Array.from({ length: review.stars }, (_, starIndex) => (
                  <span key={starIndex} className="text-[19px] text-gold-2">
                    ★
                  </span>
                ))}
              </div>
              <p className="font-serif text-[clamp(1.25rem,2.5vw,1.85rem)] font-normal italic leading-[1.5] text-white">
                “{review.text}”
              </p>
              <div className="mt-7">
                <div className="font-sans text-[15px] font-bold leading-tight text-white">
                  {review.name}
                </div>
                <div className="mt-1 font-sans text-xs font-medium uppercase leading-tight tracking-[0.06em] text-gold-2">
                  {review.role}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-[34px] flex items-center justify-center gap-[22px]">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => go(-1)}
            className="h-12 w-12 rounded-full border border-white/24 bg-white/10 text-lg text-white transition-[background-color,transform] duration-300 hover:-translate-x-0.5 hover:bg-white/20"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            {REVIEWS.map((item, dotIndex) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Go to review ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                onClick={() => setIndex(dotIndex)}
                className={cn(
                  "h-2 rounded-full border-none transition-[width,background-color] duration-400",
                  dotIndex === index ? "w-[26px] bg-gold" : "w-2 bg-white/40"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => go(1)}
            className="h-12 w-12 rounded-full border border-white/24 bg-white/10 text-lg text-white transition-[background-color,transform] duration-300 hover:translate-x-0.5 hover:bg-white/20"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
