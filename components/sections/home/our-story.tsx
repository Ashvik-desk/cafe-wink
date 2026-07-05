import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { CountUp } from "@/components/animations/count-up";
import { Button } from "@/components/ui/button";
import { SectionKicker } from "@/components/ui/section-kicker";

const STATS = [
  { value: 14.5, decimals: 1, suffix: "", unit: "h", label: "Open, every day" },
  { value: 70, decimals: 0, suffix: "+", unit: "", label: "Handcrafted dishes" },
  { value: 2, decimals: 0, suffix: "×", unit: "", label: "Fresh pasta, daily" },
] as const;

export function OurStory() {
  return (
    <section className="relative overflow-hidden bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(70px,10vw,140px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[60px] -right-10 select-none font-script text-[clamp(120px,22vw,280px)] leading-[0.8] text-emerald/[0.045]"
      >
        Wink
      </div>
      <div className="relative mx-auto grid max-w-[1220px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-[clamp(36px,6vw,80px)]">
        <Reveal>
          <SectionKicker>Our Story</SectionKicker>
          <h2 className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.01em] text-ink">
            A little corner of Europe, wrapped in emerald.
          </h2>
          <p className="mt-6 max-w-[52ch] font-sans text-[16.5px] leading-[1.75] text-ink-2">
            Café Wink began with a simple wish — to build a room you never want to leave. Beneath
            scalloped green awnings and a ceiling of paper lanterns, we pour handcrafted coffee,
            roll our pasta fresh twice a day, and plate desserts worth lingering over.
          </p>
          <p className="mt-4 max-w-[52ch] font-sans text-[16.5px] leading-[1.75] text-ink-2">
            Every ingredient is chosen with intention, every table lit for slow conversation. This
            isn&apos;t just a café — it&apos;s the setting for the memories you didn&apos;t plan to
            make.
          </p>
          <div className="mt-[38px] flex flex-wrap gap-9">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} y={16} duration={0.7} delay={index * 0.08}>
                <div className="flex items-baseline">
                  <CountUp
                    to={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    className="font-serif text-[2.6rem] font-bold leading-none text-emerald"
                  />
                  {stat.unit ? (
                    <span className="font-serif text-[1.4rem] font-semibold text-emerald">
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1.5 font-sans text-[11px] font-semibold uppercase leading-[1.3] tracking-[0.14em] text-muted">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
          <Button href="/about" variant="outline" size="md" className="mt-10">
            Read Our Story
            <span aria-hidden>→</span>
          </Button>
        </Reveal>

        <Reveal y={28} scale={0.97} duration={0.9} delay={0.1}>
          <div className="relative pb-[18px] pr-[18px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-40px_rgba(10,59,46,0.55)]">
              <Image
                src="/images/interior-dining.jpg"
                alt="Café Wink garden salon interior with chinoiserie mural and cane chairs"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 aspect-square w-[44%] max-w-[220px] overflow-hidden rounded-2xl border-[5px] border-cream shadow-[0_24px_50px_-24px_rgba(10,59,46,0.6)]">
              <Image
                src="/images/interior-lanterns.jpg"
                alt="Ornate hanging lanterns at Café Wink"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-1.5 top-6 -rotate-3 rounded-[14px] bg-gold px-[18px] py-3.5 text-white shadow-[0_18px_34px_-16px_rgba(168,134,63,0.8)]">
              <div className="font-script text-[26px] leading-[0.9]">Handmade</div>
              <div className="mt-[3px] font-sans text-[9px] font-bold uppercase leading-none tracking-[0.18em] opacity-85">
                with love, daily
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
