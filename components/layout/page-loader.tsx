"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => setHidden(true), 1300);
    const removeTimer = window.setTimeout(() => setRemoved(true), 2100);
    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-[26px] transition-[opacity,visibility] duration-700 ease-out"
      style={{
        background: "radial-gradient(120% 120% at 50% 30%, #0d5744 0%, #072b21 100%)",
        opacity: hidden ? 0 : 1,
        visibility: hidden ? "hidden" : "visible",
      }}
    >
      <div className="text-center">
        <div className="font-script text-[clamp(46px,8vw,74px)] leading-none text-white">
          Café <span className="text-gold-2">Wink</span>
        </div>
        <div className="mt-3 font-sans text-[11px] font-semibold uppercase leading-none tracking-[0.42em] text-white/66">
          A story in every bite
        </div>
      </div>
      <div className="h-0.5 w-[200px] overflow-hidden rounded-sm bg-white/16">
        <div className="h-full animate-cw-load bg-gradient-to-r from-gold to-gold-2" />
      </div>
    </div>
  );
}
