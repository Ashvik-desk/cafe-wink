"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/lightbox";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/constants/content";
import { cn } from "@/lib/utils";

type Category = (typeof GALLERY_CATEGORIES)[number];

export function GalleryExplorer() {
  const [category, setCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () =>
      category === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.cat === category),
    [category]
  );

  return (
    <section className="bg-cream px-[clamp(22px,5vw,64px)] pb-[clamp(70px,10vw,120px)] pt-[clamp(34px,5vw,56px)]">
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {GALLERY_CATEGORIES.map((entry) => {
            const active = entry === category;
            return (
              <button
                key={entry}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(entry);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "cursor-pointer rounded-full border-[1.5px] px-[22px] py-[11px] font-sans text-[13px] font-semibold leading-none transition-[background-color,color,border-color] duration-[350ms]",
                  active
                    ? "border-emerald bg-emerald text-white"
                    : "border-line bg-transparent text-ink-2 hover:border-emerald/40"
                )}
              >
                {entry}
              </button>
            );
          })}
        </div>
        <div
          key={category}
          className="animate-cw-fade-up columns-3 gap-[18px] max-[1080px]:columns-2 max-[560px]:columns-1"
        >
          {items.map((item, index) => (
            <button
              key={item.img}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative mb-[18px] block w-full cursor-pointer overflow-hidden rounded-[18px] shadow-[0_24px_50px_-34px_rgba(10,59,46,0.55)] [break-inside:avoid]"
            >
              <Image
                src={item.img}
                alt={item.title}
                width={item.width}
                height={item.height}
                sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 33vw"
                className="w-full transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <span
                className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(180deg, rgba(6,30,23,0.05) 40%, rgba(6,30,23,0.78))",
                }}
              >
                <span className="self-start rounded-full border border-white/24 bg-white/16 px-[11px] py-[5px] font-sans text-[9px] font-bold uppercase leading-none tracking-[0.14em] text-white backdrop-blur-md">
                  {item.cat}
                </span>
                <span className="mt-3 text-left font-serif text-[1.3rem] font-semibold text-white">
                  {item.title}
                </span>
              </span>
              <span
                aria-hidden
                className="absolute right-3.5 top-3.5 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/30 bg-white/16 text-[15px] text-white opacity-0 backdrop-blur-md transition-opacity duration-400 group-hover:opacity-100"
              >
                ⤢
              </span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
