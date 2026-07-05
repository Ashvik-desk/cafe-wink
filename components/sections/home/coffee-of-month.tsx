import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";

export function CoffeeOfMonth() {
  return (
    <section className="relative bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1160px]">
        <Reveal duration={0.85}>
          <div className="relative grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-stretch overflow-hidden rounded-[26px] border border-line bg-white shadow-[0_40px_90px_-50px_rgba(10,59,46,0.55)]">
            <div className="relative min-h-[340px] overflow-hidden">
              <Image
                src="/images/drink-watermelon.jpg"
                alt="Signature seasonal drink of the month"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute left-[18px] top-[18px] inline-flex items-center gap-2 rounded-full border border-white/24 bg-[rgba(6,30,23,0.5)] px-[15px] py-[9px] font-sans text-[10px] font-bold uppercase leading-none tracking-[0.18em] text-white backdrop-blur-lg">
                <span aria-hidden className="text-[13px]">
                  ☕
                </span>
                Coffee of the Month
              </div>
            </div>
            <div className="flex flex-col justify-center p-[clamp(34px,5vw,58px)]">
              <div className="font-script text-[34px] leading-[0.9] text-gold-deep">
                July&apos;s pick
              </div>
              <h3 className="mt-2.5 font-serif text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-[1.08] text-ink">
                The Tiramisu Frappé
              </h3>
              <p className="mt-4 max-w-[46ch] font-sans text-[15.5px] leading-[1.7] text-ink-2">
                Cold-pulled arabica whipped with mascarpone cream and a dusting of bitter cocoa —
                Italian dessert and afternoon coffee, folded into one tall, frosted glass.
              </p>
              <div className="mt-[26px] flex items-center gap-5">
                <span className="font-serif text-[1.7rem] font-bold text-emerald">₹275</span>
                <span aria-hidden className="h-[26px] w-px bg-line" />
                <span className="font-sans text-xs font-semibold uppercase leading-[1.4] tracking-[0.08em] text-muted">
                  Available all July
                </span>
              </div>
              <Button href="/menu" variant="primary" size="md" className="mt-[30px] self-start">
                See the Bar Menu
                <span aria-hidden>→</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
