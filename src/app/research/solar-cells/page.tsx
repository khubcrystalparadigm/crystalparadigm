import { Metadata } from "next";
import { SolarCellsHero } from "@/components/research/solar-cells/SolarCellsHero";
import { SolarCellsResearchSection } from "@/components/research/solar-cells/SolarCellsResearchSection";

export const metadata: Metadata = {
  title: "Solar Cells | Crystal Paradigm Research",
  description:
    "Accelerating TOPCon-perovskite tandem solar cells by using machine learning to discover sustainable, low-temperature doped SnO2 and ZTO transparent conducting oxides.",
};

export default function SolarCellsPage() {
  return (
    <main className="min-h-screen bg-transparent selection:bg-primary/20 selection:text-primary">
      <SolarCellsHero />
      <SolarCellsResearchSection />
    </main>
  );
}
