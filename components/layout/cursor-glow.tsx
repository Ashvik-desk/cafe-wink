"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${event.clientX - 170}px, ${event.clientY - 170}px)`;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[340px] w-[340px] rounded-full mix-blend-screen transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform [@media(pointer:fine)]:block"
      style={{
        background: "radial-gradient(circle, rgba(216,189,134,0.16) 0%, rgba(216,189,134,0) 68%)",
      }}
    />
  );
}
