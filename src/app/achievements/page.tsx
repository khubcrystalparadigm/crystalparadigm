import { Metadata } from "next";
import { AchievementsHero } from "@/components/achievements/AchievementsHero";
import { PublicationsSection } from "@/components/achievements/PublicationsSection";
import { PatentsSection } from "@/components/achievements/PatentsSection";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Achievements | Crystal Paradigm",
  description: "Recognizing our progress and impact in advancing AI-driven materials science. Publications, patents, talks and awards.",
};

export default function AchievementsPage() {
  return (
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
      <AchievementsHero />
      <PublicationsSection />
      <PatentsSection />
    </main>
  );
}
