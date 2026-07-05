import { Hero } from "@/components/sections/home/hero";
import { OurStory } from "@/components/sections/home/our-story";
import { MenuPreview } from "@/components/sections/home/menu-preview";
import { FeaturedDishes } from "@/components/sections/home/featured-dishes";
import { CoffeeOfMonth } from "@/components/sections/home/coffee-of-month";
import { ReviewsCarousel } from "@/components/sections/home/reviews-carousel";
import { InstagramGallery } from "@/components/sections/home/instagram-gallery";
import { Stats } from "@/components/sections/home/stats";
import { FaqSection } from "@/components/sections/home/faq-section";
import { ReservationCta } from "@/components/sections/home/reservation-cta";
import { Newsletter } from "@/components/sections/home/newsletter";
import { BigTextCloser } from "@/components/sections/big-text-closer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <OurStory />
      <MenuPreview />
      <FeaturedDishes />
      <CoffeeOfMonth />
      <ReviewsCarousel />
      <InstagramGallery />
      <Stats />
      <FaqSection />
      <ReservationCta />
      <Newsletter />
      <BigTextCloser script="and so," title="A story in every bite." />
    </main>
  );
}
