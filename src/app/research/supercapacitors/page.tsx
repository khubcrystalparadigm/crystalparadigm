import { Metadata } from "next";
import { SCHero } from "@/components/research/supercapacitors/SCHero";
import { SCMaterialArchitecture } from "@/components/research/supercapacitors/SCMaterialArchitecture";
import { SCCollaboration } from "@/components/research/supercapacitors/SCCollaboration";

export const metadata: Metadata = {
  title: "Solid-State Battery Team | Crystal Paradigm Research",
  description: "AI-driven solid-state battery research, engineering the atomic interfaces and crystalline structures of tomorrow's safe, high-energy-density solid electrolytes.",
};

export default function SupercapacitorsPage() {
  return (
    <main className="min-h-screen bg-transparent selection:bg-primary/20 selection:text-primary">
      {/* 
        This page uses a "Crystalline/Ceramic" design language. 
        It focuses on structure, hexagons, layers, precision and data, 
        distinct from the Lithium-ion page's fluid/energetic style.
      */}
      
      <SCHero />
      <SCMaterialArchitecture />
      <SCCollaboration />
      
    </main>
  );
}
