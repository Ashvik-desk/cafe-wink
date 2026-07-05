"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";
import { Lightbox } from "@/components/ui/lightbox";
import { GALLERY_ITEMS } from "@/constants/content";

export function InstagramGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="relative bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1300px]">
        <Reveal y={24} className="mx-auto mb-[50px] max-w-[620px] text-center">
          <SectionKicker lines="both">@cafewink</SectionKicker>
          <h2 className="mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] text-ink">
            Straight from our feed
          </h2>
          <p className="mt-3.5 font-sans text-[15.5px] leading-[1.7] text-ink-2">
            Tag <strong className="font-bold text-emerald">#CafeWink</strong> and your moment might
            just live here.
          </p>
        </Reveal>
        <div className="columns-4 gap-4 max-[1080px]:columns-3 max-[760px]:columns-2 max-[560px]:columns-1">
          {GALLERY_ITEMS.map((item, index) => (
            <Reveal key={item.img} y={26} duration={0.7} delay={(index % 4) * 0.05}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative mb-4 block w-full cursor-pointer overflow-hidden rounded-2xl shadow-[0_20px_40px_-30px_rgba(10,59,46,0.5)] [break-inside:avoid]"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 560px) 100vw, (max-width: 760px) 50vw, (max-width: 1080px) 33vw, 25vw"
                  className="w-full transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <span
                  className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                  style={{
                    background: "linear-gradient(180deg, transparent 45%, rgba(6,30,23,0.72))",
                  }}
                >
                  <span className="text-left font-sans text-xs font-semibold leading-[1.3] tracking-[0.04em] text-white">
                    {item.title}
                    <br />
                    <span className="text-[11px] font-normal opacity-75">{item.cat}</span>
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox
        items={GALLERY_ITEMS}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
