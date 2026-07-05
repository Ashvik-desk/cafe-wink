import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { TiltCard } from "@/components/animations/tilt-card";
import { SectionKicker } from "@/components/ui/section-kicker";
import { FEATURED_DISHES, formatPrice, VEG_DOT_COLORS } from "@/constants/menu";

export function FeaturedDishes() {
  return (
    <section className="relative overflow-hidden bg-forest-deep px-[clamp(22px,5vw,64px)] py-[clamp(64px,9vw,120px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(80% 60% at 50% 0%, rgba(28,138,110,0.28), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1220px]">
        <div className="mb-[52px] flex flex-wrap items-end justify-between gap-6">
          <Reveal y={24}>
            <SectionKicker tone="light">Chef&apos;s Selection</SectionKicker>
            <h2 className="mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.01em] text-white">
              Featured this week
            </h2>
          </Reveal>
          <Reveal
            y={24}
            delay={0.1}
            as="p"
            className="max-w-[38ch] font-sans text-[15px] leading-[1.7] text-white/72"
          >
            The plates and pours our regulars keep coming back for — captured just as they arrive at
            your table.
          </Reveal>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          {FEATURED_DISHES.map((dish, index) => (
            <Reveal key={dish.name} y={34} delay={index * 0.06}>
              <TiltCard className="relative cursor-pointer overflow-hidden rounded-[20px] bg-forest shadow-[0_30px_60px_-34px_rgba(0,0,0,0.7)] hover:shadow-[0_50px_90px_-34px_rgba(0,0,0,0.8)]">
                <article className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={dish.img}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw"
                    className="object-cover transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(6,30,23,0.55) 68%, rgba(6,30,23,0.95) 100%)",
                    }}
                  />
                  <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-[7px] rounded-full border border-white/24 bg-white/14 px-3 py-[7px] font-sans text-[9.5px] font-bold uppercase leading-none tracking-[0.14em] text-white backdrop-blur-lg">
                    <span
                      className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px]"
                      style={{ border: `1.5px solid ${VEG_DOT_COLORS[dish.veg]}` }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: VEG_DOT_COLORS[dish.veg] }}
                      />
                    </span>
                    {dish.section}
                  </div>
                  <div className="absolute bottom-[18px] left-5 right-5">
                    <h3 className="font-serif text-2xl font-semibold leading-[1.1] text-white">
                      {dish.name}
                    </h3>
                    <p className="mt-2 font-sans text-[13px] leading-[1.55] text-white/76">
                      {dish.desc}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-serif text-[1.35rem] font-bold text-gold-2">
                        {formatPrice(dish.price)}
                      </span>
                      <span
                        aria-hidden
                        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-gold text-base text-white shadow-[0_10px_20px_-10px_rgba(168,134,63,0.9)]"
                      >
                        →
                      </span>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
