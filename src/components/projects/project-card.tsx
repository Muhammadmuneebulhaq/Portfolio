import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Tags } from "@/components/ui/section";
import { HighlightedText } from "@/components/ui/highlighted-text";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({ project, index, level = 3 }: { project: Project; index: number; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article className="reveal group grid overflow-hidden rounded-3xl border border-line bg-card transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40 lg:grid-cols-2">
      <div className={`texture flex items-center border-b border-line bg-surface p-6 sm:p-10 lg:border-b-0 ${index % 2 ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
        <ProjectVisual slug={project.slug} />
      </div>
      <div className="flex flex-col items-start p-6 sm:p-10">
        <p className="eyebrow">
          {String(index + 1).padStart(2, "0")} · {project.category}
        </p>
        <Heading className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">{project.name}</Heading>
        <p className="mt-4 text-muted">
          <HighlightedText text={project.summary} highlights={[]} />
        </p>
        <div className="mt-6">
          <Tags items={project.technologies} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href={`/projects/${project.slug}`} aria-label={`View project: ${project.name}`}>
            View Project <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")} aria-label={`${project.name} on GitHub`}>
              GitHub <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
