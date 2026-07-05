import Link from "next/link";
import { NAV_LINKS, SITE } from "@/constants/site";
import { SocialLinks } from "@/components/layout/social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#072b21] to-[#04201a] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-5 select-none font-script text-[clamp(120px,20vw,260px)] leading-[0.8] text-white/[0.035]"
      >
        Wink
      </div>
      <div className="relative mx-auto max-w-[1220px] px-[clamp(22px,5vw,64px)] pt-[clamp(56px,7vw,90px)]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-[clamp(30px,4vw,56px)] max-[1080px]:grid-cols-2 max-[760px]:gap-8 max-[560px]:grid-cols-1">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-script text-[34px] leading-none">Café</span>
              <span className="font-script text-[34px] leading-none text-gold-2">Wink</span>
            </div>
            <p className="mt-[18px] max-w-[34ch] font-sans text-[14.5px] leading-[1.7] text-white/66">
              A story in every bite. Handcrafted coffee, hand-rolled pasta and slow evenings beneath
              emerald awnings in Anand Vihar, New Delhi.
            </p>
            <SocialLinks variant="light" className="mt-[22px] gap-[11px]" />
          </div>

          <div>
            <div className="font-sans text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-gold-2">
              Explore
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.filter((link) => link.href !== "/reservations").map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-left font-sans text-[14.5px] font-medium leading-none text-white/72 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-sans text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-gold-2">
              Hours
            </div>
            <div className="mt-5 font-sans text-[14.5px] font-medium leading-[1.8] text-white/72">
              <div className="font-semibold text-white">Open every day</div>
              {SITE.hours.label.replace(" – ", " – ")}
              <br />
              <span className="text-[13px] text-white/50">{SITE.hours.note}</span>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#7bd07b]/30 bg-[#7bd07b]/12 px-[13px] py-[7px]">
                <span className="h-[7px] w-[7px] animate-cw-pulse rounded-full bg-[#7bd07b]" />
                <span className="font-sans text-[10px] font-bold uppercase leading-none tracking-[0.1em] text-[#a9e6a9]">
                  Open now
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="font-sans text-[11px] font-bold uppercase leading-none tracking-[0.18em] text-gold-2">
              Find us
            </div>
            <div className="mt-5 font-sans text-[14.5px] font-medium leading-[1.7] text-white/72">
              <p>{SITE.address.full}</p>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-3.5 block font-semibold text-white no-underline"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-1.5 block font-semibold text-gold-2 no-underline"
              >
                {SITE.email}
              </a>
            </div>
            <Link
              href="/reservations"
              className="mt-[22px] inline-block rounded-full bg-gold px-6 py-3.5 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-white transition-transform duration-400 hover:-translate-y-0.5"
            >
              Book a Table
            </Link>
          </div>
        </div>

        <div className="mt-[clamp(44px,6vw,70px)] flex flex-wrap items-center justify-between gap-3.5 border-t border-white/10 py-[26px]">
          <div className="font-sans text-[13px] font-medium leading-normal text-white/50">
            © {year} Café Wink. Crafted with care in New Delhi.
          </div>
          <div className="flex gap-6 font-sans text-[13px] font-medium leading-none text-white/50">
            <span>Privacy</span>
            <span>Terms</span>
            <span>A story in every bite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
