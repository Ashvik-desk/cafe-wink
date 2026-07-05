import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { BigTextCloser } from "@/components/sections/big-text-closer";
import { ContactForm } from "@/components/forms/contact-form";
import { SocialLinks } from "@/components/layout/social-links";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions, private events, or just a craving for cold coffee — get in touch with Café Wink in Anand Vihar, New Delhi.",
  alternates: { canonical: "/contact" },
};

const INFO_CARDS = [
  {
    icon: "📍",
    label: "Visit",
    content: SITE.address.full,
  },
  {
    icon: "🕗",
    label: "Hours",
    content: null,
  },
  {
    icon: "☎",
    label: "Call",
    content: null,
  },
  {
    icon: "✉",
    label: "Email",
    content: null,
  },
] as const;

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        kicker="Get in touch"
        title="Come say hello"
        description="Questions, private events, or just a craving for cold coffee — we'd love to hear from you. Look for the green awnings."
        watermark="Hello"
        watermarkSide="left"
        radialPosition="70% 0%"
        compact
      />

      <section className="bg-cream px-[clamp(22px,5vw,64px)] pb-[clamp(70px,10vw,120px)] pt-[clamp(44px,6vw,80px)]">
        <div className="mx-auto grid max-w-[1220px] grid-cols-[0.9fr_1.1fr] items-start gap-[clamp(24px,4vw,48px)] max-[1080px]:grid-cols-1">
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
              {INFO_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="rounded-[18px] border border-line bg-white p-6 shadow-[0_24px_50px_-44px_rgba(10,59,46,0.5)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-2 text-xl text-emerald">
                    <span aria-hidden>{card.icon}</span>
                  </div>
                  <div className="mt-4 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-gold-deep">
                    {card.label}
                  </div>
                  {card.label === "Visit" ? (
                    <p className="mt-2 font-sans text-sm font-medium leading-[1.6] text-ink">
                      {card.content}
                    </p>
                  ) : null}
                  {card.label === "Hours" ? (
                    <p className="mt-2 font-sans text-sm font-medium leading-[1.6] text-ink">
                      Open every day
                      <br />
                      {SITE.hours.label}
                      <br />
                      <span className="text-[13px] text-muted">{SITE.hours.note}</span>
                    </p>
                  ) : null}
                  {card.label === "Call" ? (
                    <a
                      href={`tel:${SITE.phone}`}
                      className="mt-2 block font-sans text-[15px] font-semibold leading-normal text-emerald no-underline"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  ) : null}
                  {card.label === "Email" ? (
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-2 block font-sans text-[15px] font-semibold leading-normal text-emerald no-underline"
                    >
                      {SITE.email}
                    </a>
                  ) : null}
                </div>
              ))}
            </div>

            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Café Wink in Google Maps"
              className="relative block min-h-[260px] overflow-hidden rounded-[20px] border border-line no-underline shadow-[0_30px_60px_-44px_rgba(10,59,46,0.55)]"
            >
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "linear-gradient(135deg, #e8eee4, #d9e6dd)" }}
              />
              <svg
                aria-hidden
                className="absolute inset-0 h-full w-full opacity-50"
                viewBox="0 0 400 260"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="400" height="260" fill="#e2ece4" />
                <path
                  d="M0 70 H400 M0 150 H400 M0 210 H400 M90 0 V260 M210 0 V260 M320 0 V260"
                  stroke="#c3d6c8"
                  strokeWidth="6"
                  fill="none"
                />
                <path d="M0 110 L400 40" stroke="#b7cdbe" strokeWidth="10" fill="none" />
                <rect x="30" y="80" width="50" height="60" fill="#d3e2d6" />
                <rect x="230" y="160" width="70" height="42" fill="#d3e2d6" />
                <rect x="120" y="12" width="70" height="46" fill="#d3e2d6" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                <div className="flex h-10 w-10 -rotate-45 items-center justify-center rounded-[50%_50%_50%_0] bg-emerald shadow-[0_12px_24px_-8px_rgba(11,107,83,0.7)]">
                  <span aria-hidden className="rotate-45 text-base text-white">
                    ☕
                  </span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-[14px] border border-white/60 bg-white/86 px-[18px] py-3.5 backdrop-blur-lg">
                <div>
                  <div className="font-sans text-[13px] font-bold leading-[1.3] text-ink">
                    Café Wink
                  </div>
                  <div className="font-sans text-xs font-medium leading-[1.3] text-muted">
                    Anand Vihar, New Delhi
                  </div>
                </div>
                <span className="inline-flex items-center gap-[7px] font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-emerald">
                  Directions →
                </span>
              </div>
            </a>
          </div>

          <div className="rounded-3xl border border-line bg-white p-[clamp(26px,3.4vw,42px)] shadow-[0_40px_80px_-54px_rgba(10,59,46,0.6)]">
            <h2 className="font-serif text-[1.8rem] font-bold text-ink">Send us a note</h2>
            <p className="mt-2.5 font-sans text-[14.5px] leading-[1.6] text-ink-2">
              We usually reply within a day. For same-day bookings, a quick call is fastest.
            </p>
            <ContactForm />
            <div className="mt-7 border-t border-line pt-6">
              <div className="font-sans text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-muted">
                Follow along
              </div>
              <SocialLinks variant="dark" withPhone className="mt-3.5" />
            </div>
          </div>
        </div>
      </section>

      <BigTextCloser script="come say hello" title="Find us by the green awnings." />
    </main>
  );
}
