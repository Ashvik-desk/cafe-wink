"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-gold-deep to-gold-2 shadow-[0_0_12px_rgba(194,161,92,0.7)]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
