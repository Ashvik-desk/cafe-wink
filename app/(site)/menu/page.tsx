import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { MenuExplorer } from "@/components/sections/menu-explorer";
import { BigTextCloser } from "@/components/sections/big-text-closer";

export const metadata: Metadata = {
  title: "The Menu",
  description:
    "Handcrafted coffee, wood-fired pizza, pasta rolled fresh twice a day, and desserts worth the drive — the full Café Wink menu.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <main>
      <PageHeader
        kicker="Every dish, a story"
        title="The Menu"
        description="Handcrafted coffee, wood-fired pizza, pasta rolled fresh twice a day, and desserts worth the drive. Prices in ₹; government taxes extra."
        watermark="Menu"
        watermarkSide="right"
        radialPosition="80% 0%"
      />
      <MenuExplorer />
      <BigTextCloser script="buon appetito" title="Come hungry, leave happy." maxWidth="16ch" />
    </main>
  );
}
