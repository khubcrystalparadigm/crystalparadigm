import { Metadata } from "next";
import { LiIonHero } from "@/components/research/lithium-ion/LiIonHero";
import { ResearchDomains } from "@/components/research/lithium-ion/ResearchDomains";
import { Collaboration } from "@/components/research/lithium-ion/Collaboration";

export const metadata: Metadata = {
  title: "Lithium-ion Team | AI-Driven Battery Research | Crystal Paradigm",
  description: "Explore how the Crystal Paradigm Lithium-ion research team accelerates battery innovation using Artificial Intelligence, high-performance simulation and advanced materials science.",
};

export default function LithiumIonPage() {
  return (
    <main className="min-h-screen bg-transparent relative overflow-hidden pt-24 sm:pt-32">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-40 right-[-10%] w-[40%] aspect-square rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[30%] aspect-square rounded-full bg-teal-500/10 blur-[100px] pointer-events-none" />

      {/* Navigation */}


      {/* Core Sections */}
      <LiIonHero />
      <ResearchDomains />
      
      {/* Community & Future */}
      <Collaboration />
    </main>
  );
}
