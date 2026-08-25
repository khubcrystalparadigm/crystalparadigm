import { Metadata } from "next";
import { MHHero } from "@/components/research/magnetic-hyperthermia/MHHero";
import { MHResearchDomains } from "@/components/research/magnetic-hyperthermia/MHResearchDomains";
import { MHCollaboration } from "@/components/research/magnetic-hyperthermia/MHCollaboration";

export const metadata: Metadata = {
  title: "Magnetic Materials Team | AI-Driven Nanomedicine | Crystal Paradigm",
  description: "Explore how the Crystal Paradigm Magnetic Materials research team accelerates cancer treatment innovation using Artificial Intelligence and targeted magnetic nanoparticles.",
};

export default function MagneticHyperthermiaPage() {
  return (
    <main className="min-h-screen bg-transparent relative overflow-hidden pt-24 sm:pt-32">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-40 right-[-10%] w-[40%] aspect-square rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[30%] aspect-square rounded-full bg-teal-500/10 blur-[100px] pointer-events-none" />

      {/* Core Sections */}
      <MHHero />
      <MHResearchDomains />
      
      {/* Community & Future */}
      <MHCollaboration />
    </main>
  );
}
