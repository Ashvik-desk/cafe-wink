import { Reveal } from "@/components/animations/reveal";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function Newsletter() {
  return (
    <section className="relative bg-cream px-[clamp(22px,5vw,64px)] pb-[clamp(70px,9vw,120px)] pt-[clamp(50px,7vw,96px)]">
      <Reveal y={24}>
        <div className="mx-auto max-w-[720px] rounded-3xl border border-line bg-gradient-to-br from-cream-2 to-white p-[clamp(36px,5vw,60px)] text-center">
          <div className="font-script text-[34px] leading-[0.9] text-gold-deep">
            Stay in the loop
          </div>
          <h2 className="mt-2.5 font-serif text-[clamp(1.7rem,3.6vw,2.5rem)] font-bold leading-[1.1] text-ink">
            Seasonal specials, first dibs on events
          </h2>
          <p className="mx-auto mt-3.5 max-w-[44ch] font-sans text-[15px] leading-[1.7] text-ink-2">
            One thoughtful note a month. New dishes, quiet evenings, and the occasional secret
            off-menu pour.
          </p>
          <NewsletterForm />
        </div>
      </Reveal>
    </section>
  );
}
