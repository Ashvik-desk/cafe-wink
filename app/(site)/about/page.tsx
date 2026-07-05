import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/animations/reveal";
import { SectionKicker } from "@/components/ui/section-kicker";
import { TIMELINE_STEPS } from "@/constants/content";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Café Wink was imagined as a little escape from the rush of the city — emerald awnings, warm light, and time that slows down in Anand Vihar, New Delhi.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  "Handcrafted, always",
  "Fresh over convenient",
  "Warm, genuine hospitality",
  "Spaces made to be remembered",
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        kicker="About Café Wink"
        title="A room you never want to leave."
        watermark="Story"
        watermarkSide="left"
        radialPosition="20% 0%"
        titleMaxWidth="16ch"
      />

      <section className="bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(60px,9vw,120px)]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-center gap-[clamp(36px,6vw,74px)]">
          <Reveal y={26}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-44px_rgba(10,59,46,0.55)]">
              <Image
                src="/images/storefront-night.jpg"
                alt="Café Wink glowing at dusk"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal y={26} delay={0.1}>
            <div className="font-script text-[34px] leading-[0.9] text-gold-deep">
              Where it begins
            </div>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.08] text-ink">
              Emerald awnings, warm light, and time that slows down
            </h2>
            <p className="mt-5 font-sans text-[16.5px] leading-[1.75] text-ink-2">
              Café Wink was imagined as a little escape from the rush of the city — a corner of
              Anand Vihar dressed in scalloped green awnings, paper lanterns and cane-back chairs,
              where a cup of coffee is an invitation to stay a while.
            </p>
            <p className="mt-4 font-sans text-[16.5px] leading-[1.75] text-ink-2">
              We believe hospitality is in the details: pasta rolled by hand each morning, coffee
              pulled with care, and a room lit so softly that conversations stretch long past the
              last bite.
            </p>
            <div className="mt-7 flex items-center gap-3.5 border-t border-line pt-6">
              <span className="font-script text-[40px] leading-[0.8] text-emerald">Wink</span>
              <span className="font-sans text-[13px] font-medium leading-normal text-muted">
                A story in every bite —
                <br />
                every single day, 8:30 AM to 11 PM.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-gradient-to-b from-cream-2 to-cream px-[clamp(22px,5vw,64px)] py-[clamp(60px,9vw,110px)]">
        <div className="mx-auto max-w-[820px]">
          <Reveal y={20} className="mb-14 text-center">
            <SectionKicker lines="both">How we came to be</SectionKicker>
            <h2 className="mt-[18px] font-serif text-[clamp(2rem,4.6vw,3.2rem)] font-bold leading-[1.05] text-ink">
              Our journey, chapter by chapter
            </h2>
          </Reveal>
          <div className="relative pl-11">
            <div
              aria-hidden
              className="absolute bottom-1.5 left-[15px] top-1.5 w-0.5 bg-gradient-to-b from-gold-2 to-gold-2/15"
            />
            {TIMELINE_STEPS.map((entry, index) => {
              const last = index === TIMELINE_STEPS.length - 1;
              return (
                <Reveal
                  key={entry.step}
                  y={22}
                  duration={0.7}
                  delay={index * 0.05}
                  className={cn("relative", !last && "pb-10")}
                >
                  <span
                    className={cn(
                      "absolute -left-11 top-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-cream text-[13px] text-white",
                      last
                        ? "bg-gold shadow-[0_0_0_2px_var(--color-gold)]"
                        : "bg-emerald shadow-[0_0_0_2px_var(--color-emerald)]"
                    )}
                  >
                    {entry.step}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-ink">{entry.title}</h3>
                  <p className="mt-2 font-sans text-[15.5px] leading-[1.7] text-ink-2">
                    {entry.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream px-[clamp(22px,5vw,64px)] py-[clamp(60px,9vw,120px)]">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
            <Reveal>
              <div
                className="h-full rounded-[22px] px-[34px] py-[38px] text-white shadow-[0_34px_70px_-44px_rgba(10,59,46,0.7)]"
                style={{ background: "linear-gradient(165deg, #0d5744, #072b21)" }}
              >
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] border border-white/20 bg-white/12 text-2xl">
                  ✦
                </div>
                <h3 className="mt-[22px] font-serif text-[1.6rem] font-semibold">Our Mission</h3>
                <p className="mt-3 font-sans text-[15px] leading-[1.7] text-white/80">
                  To turn an ordinary afternoon into a story worth retelling — one honest plate and
                  one unhurried cup at a time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-[22px] border border-line bg-white px-[34px] py-[38px] shadow-[0_30px_60px_-44px_rgba(10,59,46,0.5)]">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-cream-2 text-2xl text-emerald">
                  ◈
                </div>
                <h3 className="mt-[22px] font-serif text-[1.6rem] font-semibold text-ink">
                  Our Vision
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-[1.7] text-ink-2">
                  To be Delhi&apos;s most loved neighbourhood café — a warm, green sanctuary where
                  the whole city feels welcome to slow down.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="h-full rounded-[22px] border border-line bg-white px-[34px] py-[38px] shadow-[0_30px_60px_-44px_rgba(10,59,46,0.5)]">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-cream-2 text-2xl text-gold-deep">
                  ❦
                </div>
                <h3 className="mt-[22px] font-serif text-[1.6rem] font-semibold text-ink">
                  Our Values
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5">
                  {VALUES.map((value) => (
                    <li
                      key={value}
                      className="flex items-center gap-2.5 font-sans text-[14.5px] font-medium leading-[1.4] text-ink-2"
                    >
                      <span aria-hidden className="text-emerald">
                        —
                      </span>
                      {value}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-deep px-[clamp(22px,5vw,64px)] py-[clamp(56px,8vw,110px)] text-center">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 0%, rgba(28,138,110,0.25), transparent 70%)",
          }}
        />
        <Reveal y={24} duration={0.9} className="relative mx-auto max-w-[820px]">
          <div aria-hidden className="font-serif text-[44px] leading-[0.6] text-gold-2">
            “
          </div>
          <p className="mt-2.5 font-serif text-[clamp(1.4rem,3.2vw,2.3rem)] font-normal italic leading-[1.45] text-white">
            Good coffee, honest food, and a beautiful room. Everything else is just detail — but oh,
            how we love the details.
          </p>
          <div className="mt-[26px] font-sans text-xs font-semibold uppercase leading-none tracking-[0.2em] text-gold-2">
            — The {SITE.name} Team
          </div>
        </Reveal>
      </section>
    </main>
  );
}
