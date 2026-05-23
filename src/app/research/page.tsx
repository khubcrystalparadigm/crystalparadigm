import { ResearchHero } from "@/components/research/ResearchHero";
import { ResearchGrid } from "@/components/research/ResearchGrid";
import { ComputationalPower } from "@/components/research/ComputationalPower";

export default function ResearchPage() {
  return (
    <>
      <ResearchHero />
      <ResearchGrid />
      <ComputationalPower />
    </>
  );
}
