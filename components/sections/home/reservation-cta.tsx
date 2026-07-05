import Image from "next/image";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { SITE } from "@/constants/site";

export function ReservationCta() {
  return (
    <section className="relative px-[clamp(22px,5vw,64px)] py-[clamp(30px,5vw,72px)]">
      <Reveal y={30} duration={0.9}>
        <div className="relative mx-auto flex min-h-[clamp(340px,44vw,460px)] max-w-[1220px] items-center overflow-hidden rounded-[28px]">
          <Image
            src="/images/storefront-night.jpg"
            alt="Café Wink at dusk with glowing lanterns"
            fill
            sizes="(max-width: 1220px) 100vw, 1220px"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,30,23,0.88) 0%, rgba(6,30,23,0.55) 55%, rgba(6,30,23,0.25) 100%)",
            }}
          />
          <div className="relative z-[1] max-w-[640px] p-[clamp(34px,6vw,72px)]">
            <div className="font-script text-[clamp(28px,4vw,42px)] leading-[0.9] text-gold-2">
              Reserve your
            </div>
            <h2 className="mt-1.5 font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.02] text-white">
              Perfect Evening
            </h2>
            <p className="mt-[18px] max-w-[44ch] font-sans text-base leading-[1.7] text-white/84">
              Corner tables under the string lights fill up fast. Reserve in seconds and we&apos;ll
              have your seat glowing when you arrive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="/reservations" variant="gold" size="lg" className="px-[34px]">
                Book Now
                <span aria-hidden>→</span>
              </Button>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/40 px-7 py-[17px] font-sans text-[12.5px] font-bold uppercase leading-none tracking-[0.1em] text-white no-underline transition-colors duration-400 hover:bg-white/14"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
