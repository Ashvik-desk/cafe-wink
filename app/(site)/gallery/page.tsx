import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { GalleryExplorer } from "@/components/sections/gallery-explorer";
import { BigTextCloser } from "@/components/sections/big-text-closer";

export const metadata: Metadata = {
  title: "The Gallery",
  description:
    "A walk through the rooms, plates and little green world of Café Wink in Anand Vihar, New Delhi.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        kicker="Moments at Wink"
        title="The Gallery"
        description="A walk through our rooms, our plates and our little green world. Tap any frame to view it up close."
        radialPosition="50% 0%"
        centered
        compact
      />
      <GalleryExplorer />
      <BigTextCloser script="till next time" title="Made to be remembered." maxWidth="13ch" />
    </main>
  );
}
