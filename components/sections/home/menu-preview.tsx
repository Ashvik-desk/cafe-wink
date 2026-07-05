import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { SectionKicker } from "@/components/ui/section-kicker";
import { formatPrice, MENU_PREVIEW } from "@/constants/menu";

export function MenuPreview() {
  return (
    <section className="relative bg-gradient-to-b from-cream-2 to-cream px-[clamp(22px,5vw,64px)] py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1220px]">
        <Reveal y={24} className="mx-auto mb-[58px] max-w-[640px] text-center">
          <SectionKicker lines="both">The Menu</SectionKicker>
          <h2 className="mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.01em] text-ink">
            A taste of what we pour &amp; plate
          </h2>
          <p className="mt-4 font-sans text-base leading-[1.7] text-ink-2">
            From silky cappuccinos to hand-rolled gnocchi and Belgian chocolate — a small preview of
            a much longer love letter.
          </p>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[26px]">
          {MENU_PREVIEW.map((group, index) => (
            <Reveal key={group.group} y={30} delay={index * 0.08}>
              <div className="rounded-[20px] border border-line bg-white px-[30px] py-[34px] shadow-[0_30px_60px_-44px_rgba(10,59,46,0.5)] transition-[box-shadow,transform] duration-400 hover:-translate-y-1.5 hover:shadow-[0_44px_80px_-40px_rgba(10,59,46,0.45)]">
                <div className="font-serif text-[1.7rem] font-semibold italic text-emerald">
                  {group.group}
                </div>
                <div className="mb-[22px] mt-1.5 font-sans text-[10.5px] font-semibold uppercase leading-none tracking-[0.2em] text-gold-deep">
                  {group.sub}
                </div>
                {group.items.map(([name, price]) => (
                  <div
                    key={name}
                    className="flex items-baseline gap-3 border-b border-dashed border-line py-[11px]"
                  >
                    <span className="font-sans text-[15.5px] font-medium leading-[1.3] text-ink">
                      {name}
                    </span>
                    <span
                      aria-hidden
                      className="flex-1 -translate-y-1 border-b border-dotted border-emerald/22"
                    />
                    <span className="font-sans text-sm font-bold leading-none text-gold-deep">
                      {formatPrice(price)}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal y={20} className="mt-[50px] text-center">
          <Button href="/menu" variant="primary" size="lg" className="px-9">
            View Full Menu
            <span aria-hidden>→</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
