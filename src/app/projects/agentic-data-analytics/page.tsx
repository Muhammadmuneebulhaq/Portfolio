import type { Metadata } from "next";
import { CaseStudy } from "@/components/projects/case-study";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const project = getProject("agentic-data-analytics");

export const metadata: Metadata = pageMetadata(project.title, project.summary, "/projects/agentic-data-analytics");

export default function AnalyticsPage() {
  return <CaseStudy project={project} />;
}
