import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-forest">
      <Image
        src="/images/storefront-day.jpg"
        alt="Café Wink storefront with emerald scalloped awnings, white façade and warm string lights"
        fill
        priority
        sizes="100vw"
        className="animate-cw-hero-img object-cover"
        style={{ objectPosition: "center 38%" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,36,28,0.66) 0%, rgba(7,36,28,0.14) 32%, rgba(7,36,28,0.22) 54%, rgba(6,30,23,0.86) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(130% 90% at 50% 12%, transparent 42%, rgba(6,30,23,0.5) 100%)",
        }}
      />
      <div className="relative z-[2] mx-auto w-full max-w-[1180px] px-[clamp(22px,5vw,64px)] pb-[clamp(74px,10vh,128px)] pt-[100px]">
        <div
          className="inline-flex animate-cw-hero items-center gap-[9px] rounded-full border border-white/26 bg-white/12 px-[15px] py-2 font-sans text-[10.5px] font-semibold uppercase leading-none tracking-[0.16em] text-white backdrop-blur-lg"
          style={{ animationDelay: "1.35s", animationDuration: "0.9s" }}
        >
          <span className="h-2 w-2 animate-cw-pulse rounded-full bg-[#7bd07b]" />
          Open now · 8:30 AM – 11 PM
        </div>
        <div
          className="mb-1.5 mt-[22px] animate-cw-hero font-script text-[clamp(24px,4vw,38px)] text-gold-2"
          style={{ animationDelay: "1.5s", animationDuration: "0.9s" }}
        >
          a story in every bite
        </div>
        <h1
          className="max-w-[15ch] animate-cw-hero font-serif text-[clamp(3rem,8.4vw,7rem)] font-bold leading-[0.98] tracking-[-0.01em] text-white [text-shadow:0_2px_40px_rgba(6,30,23,0.4)]"
          style={{ animationDelay: "1.62s" }}
        >
          Every Cup Has a Story.
        </h1>
        <p
          className="mt-[26px] max-w-[52ch] animate-cw-hero font-sans text-[clamp(15px,1.5vw,18.5px)] leading-[1.65] text-white/90"
          style={{ animationDelay: "1.78s" }}
        >
          Handcrafted coffee, artisan plates and unhurried evenings beneath emerald awnings — where
          every visit in the heart of Anand Vihar becomes a memory worth keeping.
        </p>
        <div
          className="mt-[38px] flex animate-cw-hero flex-wrap gap-[15px]"
          style={{ animationDelay: "1.94s" }}
        >
          <Button href="/menu" variant="primary" size="lg">
            Explore Menu
            <span aria-hidden className="text-[15px]">
              →
            </span>
          </Button>
          <Button href="/reservations" variant="glass" size="lg">
            Reserve a Table
          </Button>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute bottom-[26px] left-1/2 z-[2] flex -translate-x-1/2 animate-cw-hero flex-col items-center gap-[9px] max-[980px]:hidden"
        style={{ animationDelay: "2.1s" }}
      >
        <span className="font-sans text-[10px] font-semibold uppercase leading-none tracking-[0.34em] text-white/72">
          Scroll
        </span>
        <span className="relative h-11 w-px overflow-hidden bg-white/28">
          <span className="absolute -left-px top-0 h-2.5 w-[3px] animate-cw-scroll rounded-sm bg-gold-2" />
        </span>
      </div>
    </section>
  );
}
