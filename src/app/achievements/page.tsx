import { Metadata } from "next";
import { AchievementsHero } from "@/components/achievements/AchievementsHero";
import { PublicationsSection } from "@/components/achievements/PublicationsSection";
import { PatentsSection } from "@/components/achievements/PatentsSection";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Achievements | Crystal Paradigm",
  description: "Recognizing our progress and impact in advancing AI-driven materials science. Publications, patents, talks, and awards.",
};

export default function AchievementsPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <AchievementsHero />
      <PublicationsSection />
      <PatentsSection />
      
      {/* Collaborate With Us banner at the bottom */}
      <section className="py-12 sm:py-16">
        <CTASection 
          title="Collaborate With Us"
          description="Join us in building the next generation of sustainable energy materials."
          buttonText="Get in Touch"
          buttonHref="/contact"
        />
      </section>
    </main>
  );
}
