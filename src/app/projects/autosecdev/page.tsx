import type { Metadata } from "next";
import { CaseStudy } from "@/components/projects/case-study";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const project = getProject("autosecdev");

export const metadata: Metadata = pageMetadata(project.title, project.summary, "/projects/autosecdev");

export default function AutoSecDevPage() {
  return <CaseStudy project={project} />;
}
