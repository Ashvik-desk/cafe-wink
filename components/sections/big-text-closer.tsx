import { Reveal } from "@/components/animations/reveal";

interface BigTextCloserProps {
  script: string;
  title: string;
  maxWidth?: string;
}

export function BigTextCloser({ script, title, maxWidth = "15ch" }: BigTextCloserProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-cream-2 px-[clamp(22px,5vw,64px)] py-[clamp(74px,11vw,152px)] text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(56% 78% at 50% 120%, rgba(11,107,83,0.07), transparent 68%)",
        }}
      />
      <Reveal y={32} duration={0.9} className="relative mx-auto max-w-[1180px]">
        <span
          aria-hidden
          className="mb-[22px] block h-[clamp(40px,6vw,60px)] w-px bg-gradient-to-b from-transparent to-gold mx-auto"
        />
        <div className="font-script text-[clamp(26px,4vw,46px)] leading-[0.9] text-gold-deep">
          {script}
        </div>
        <h2
          className="mx-auto mt-3 text-balance font-serif text-[clamp(2.7rem,10vw,9rem)] font-bold leading-[0.95] tracking-[-0.02em] text-ink"
          style={{ maxWidth }}
        >
          {title}
        </h2>
      </Reveal>
    </section>
  );
}
