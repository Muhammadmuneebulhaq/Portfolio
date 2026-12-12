import type { Metadata } from "next";
import { CaseStudy } from "@/components/projects/case-study";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const project = getProject("autostix");

export const metadata: Metadata = pageMetadata(project.title, project.summary, "/projects/autostix");

export default function AutostixPage() {
  return <CaseStudy project={project} />;
}
