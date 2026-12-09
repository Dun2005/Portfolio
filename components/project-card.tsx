import type { Project } from "@/lib/site";

export function ProjectCard({
  project,
  heading: Heading = "h2",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="flex h-full flex-col rounded-lg border bg-card p-6 transition-colors hover:border-ring">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <Heading className="text-lg font-semibold tracking-tight">{project.name}</Heading>
        {project.status && (
          <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            {project.status}
          </span>
        )}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li key={tech} className="rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
        {project.github && (
          <a href={project.github} aria-label={`${project.name} source code`} className="underline underline-offset-4">
            Source code
          </a>
        )}
        {project.demo && (
          <a href={project.demo} aria-label={`${project.name} demo`} className="underline underline-offset-4">
            Try demo
          </a>
        )}
      </div>
    </article>
  );
}
