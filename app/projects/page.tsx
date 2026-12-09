import { projects } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";

export default function ProjectsPage() {
  return (
    <div className="container py-8">
      <PageHeader
        title="Projects"
        subtitle="A selection of things I've designed and built."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
