import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ReservationBooking } from "@/components/forms/reservation-booking";
import { BigTextCloser } from "@/components/sections/big-text-closer";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your perfect evening at Café Wink — pick a date and time, tell us who's coming, and we'll have your table glowing when you arrive.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <main>
      <PageHeader
        kicker="Book a table"
        title="Reserve your perfect evening"
        description="Pick a date and time, tell us who's coming, and we'll have your table glowing when you arrive. Instant confirmation."
        watermark="Reserve"
        watermarkSide="right"
        radialPosition="30% 0%"
        compact
      />
      <section className="bg-cream px-[clamp(22px,5vw,64px)] pb-[clamp(70px,10vw,120px)] pt-[clamp(44px,6vw,80px)]">
        <div className="mx-auto max-w-[1120px]">
          <ReservationBooking />
        </div>
      </section>
      <BigTextCloser script="we'll be waiting" title="Your table, by the lanterns." />
    </main>
  );
}
