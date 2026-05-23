import { ProjectList } from "@/components/projects/ProjectList";

export default function ProjectsPage() {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-28">
      <div className="container-main section-padding py-12 sm:py-16">
        <h1 className="page-heading mb-4 sm:mb-6">Our Projects</h1>
        <p className="body-text max-w-xl">
          Collaborative projects driving innovation in energy materials and AI.
        </p>
      </div>
      <ProjectList />
    </section>
  );
}
