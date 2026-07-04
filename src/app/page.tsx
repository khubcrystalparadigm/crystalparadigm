import { HomeHero } from "@/components/home/HomeHero";
import { ResearchWorkflow } from "@/components/home/ResearchWorkflow";
import { ResearchPillars } from "@/components/home/ResearchPillars";
import { AchievementsGlance } from "@/components/home/AchievementsGlance";
import { ResearchHighlights } from "@/components/home/ResearchHighlights";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ResearchWorkflow />
      <ResearchPillars />
      <AchievementsGlance />
      <ResearchHighlights />
    </>
  );
}
