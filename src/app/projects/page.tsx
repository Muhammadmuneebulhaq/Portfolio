import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { PageHeader } from "@/components/ui/section";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Projects",
  "Case studies: AutoSTIX, AutoSecDev and an agentic AI data analytics platform.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Selected Work" lead="Research, experiments, and engineering projects exploring intelligent systems." />
      <div className="wrap space-y-6 py-10">
        {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} level={2} />)}
      </div>
    </>
  );
}
