import { TeamProfiles } from "@/components/team/TeamProfiles";
import { TeamGrid } from "@/components/team/TeamGrid";

export default function TeamPage() {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-28">
      <div className="container-main section-padding py-12 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <h1 className="page-heading mb-4 sm:mb-6">Our Team</h1>
            <p className="body-text max-w-md">
              A diverse group of scientists, engineers, and researchers united by a common mission.
            </p>
          </div>
        </div>
      </div>
      <TeamProfiles />
      <TeamGrid />
    </section>
  );
}
