import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageLoader } from "@/components/layout/page-loader";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { FloatingButtons } from "@/components/layout/floating-buttons";
import { RestaurantJsonLd } from "@/components/seo/json-ld";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <RestaurantJsonLd />
      <PageLoader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      {children}
      <Footer />
      <FloatingButtons />
    </div>
  );
}
