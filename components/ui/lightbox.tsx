"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryItem } from "@/types";

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null && items.length > 0;
  const item = open ? items[index % items.length] : undefined;

  const step = useCallback(
    (delta: number) => {
      if (index === null || items.length === 0) return;
      onNavigate((index + delta + items.length) % items.length);
    },
    [index, items.length, onNavigate]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, step]);

  return (
    <AnimatePresence>
      {open && item ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex cursor-zoom-out items-center justify-center bg-[rgba(5,24,18,0.92)] p-[clamp(16px,4vw,60px)] backdrop-blur-[10px]"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/24 bg-white/12 text-xl text-white transition-colors duration-300 hover:bg-white/24"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            className="absolute left-[clamp(10px,3vw,36px)] top-1/2 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full border border-white/24 bg-white/10 text-[22px] text-white transition-colors duration-300 hover:bg-white/22"
          >
            ←
          </button>
          <motion.figure
            key={item.img}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="m-0 flex max-h-[86vh] max-w-[1000px] cursor-default flex-col items-center"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={item.width}
              height={item.height}
              sizes="(max-width: 1000px) 100vw, 1000px"
              className="max-h-[76vh] w-auto rounded-[14px] object-contain shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]"
            />
            <figcaption className="mt-[18px] text-center">
              <div className="font-serif text-[1.4rem] font-semibold text-white">{item.title}</div>
              <div className="mt-[5px] font-sans text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-gold-2">
                {item.cat}
              </div>
            </figcaption>
          </motion.figure>
          <button
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            className="absolute right-[clamp(10px,3vw,36px)] top-1/2 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full border border-white/24 bg-white/10 text-[22px] text-white transition-colors duration-300 hover:bg-white/22"
          >
            →
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
