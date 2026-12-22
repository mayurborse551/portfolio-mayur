import { ArrowUpRight, Github } from "lucide-react";

import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { SmartLink } from "./SmartLink";
import { Tag } from "./Tag";

const linkClass =
  "group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-teal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { featured } = project;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-soft hover:shadow-lift">
      <div
        className={cn(
          "relative overflow-hidden border-b border-border bg-surface",
          featured ? "aspect-[16/10]" : "aspect-[16/9]",
        )}
      >
        <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <ProjectVisual index={index} />
          )}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col", featured ? "p-7 sm:p-8" : "p-6")}>
        <p className="eyebrow mb-3 text-muted-foreground">
          {project.category} · {project.projectType}
        </p>
        <h3
          className={cn(
            "font-display font-medium tracking-tight",
            featured ? "text-2xl" : "text-xl",
          )}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-[0.95rem] text-muted-foreground">{project.description}</p>
        {project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
        {project.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag, tagIndex) => (
              <li key={`${tag}-${tagIndex}`}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-7">
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-5">
              {project.githubUrl && (
                <SmartLink href={project.githubUrl} className={linkClass}>
                  <Github className="size-4" aria-hidden="true" />
                  GitHub
                </SmartLink>
              )}
              {project.liveUrl && (
                <SmartLink href={project.liveUrl} className={linkClass}>
                  Live demo
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </SmartLink>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" tone="surface">
      <SectionHeading
        id="projects"
        index="03"
        label="Projects"
        title="Selected work."
        description="Independent, academic and team projects from my development journey."
      />

      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={cn(
              project.featured ? "lg:col-span-3" : "lg:col-span-2",
              !project.featured && index === projects.length - 1 && "md:max-lg:col-span-2",
            )}
          >
            <Reveal delay={(index % 3) * 90} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
