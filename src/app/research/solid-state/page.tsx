import { Metadata } from "next";
import { SSHero } from "@/components/research/solid-state/SSHero";
import { SSMaterialArchitecture } from "@/components/research/solid-state/SSMaterialArchitecture";
import { SSCollaboration } from "@/components/research/solid-state/SSCollaboration";

export const metadata: Metadata = {
  title: "Solid-State Battery Team | Crystal Paradigm Research",
  description: "AI-driven solid-state battery research, engineering the atomic interfaces and crystalline structures of tomorrow's safe, high-energy-density solid electrolytes.",
};

export default function SolidStatePage() {
  return (
    <main className="min-h-screen bg-transparent selection:bg-primary/20 selection:text-primary">
      {/* 
        This page uses a "Crystalline/Ceramic" design language. 
        It focuses on structure, hexagons, layers, precision and data, 
        distinct from the Lithium-ion page's fluid/energetic style.
      */}
      
      <SSHero />
      <SSMaterialArchitecture />
      <SSCollaboration />
      
    </main>
  );
}
