import { HomeHero } from "@/components/home/HomeHero";
import { MaterialsDecisionsSection } from "@/components/home/MaterialsDecisionsSection";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <MaterialsDecisionsSection />
      <HomeContactCTA />
    </>
  );
}
