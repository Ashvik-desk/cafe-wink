import { Reveal } from "@/components/animations/reveal";
import { CountUp } from "@/components/animations/count-up";

const STATS = [
  { value: 48000, decimals: 0, suffix: "+", label: "Cups poured" },
  { value: 4.9, decimals: 1, suffix: "", label: "Average rating" },
  { value: 70, decimals: 0, suffix: "+", label: "Menu creations" },
  { value: 365, decimals: 0, suffix: "", label: "Days a year, open" },
] as const;

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-forest px-[clamp(22px,5vw,64px)] py-[clamp(56px,7vw,96px)]">
      <div className="relative mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-[30px] text-center">
        {STATS.map((stat, index) => (
          <Reveal key={stat.label} y={20} duration={0.7} delay={index * 0.08}>
            <CountUp
              to={stat.value}
              decimals={stat.decimals}
              suffix={stat.suffix}
              className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-none text-gold-2"
            />
            <div className="mt-2 font-sans text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.16em] text-white/62">
              {stat.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
