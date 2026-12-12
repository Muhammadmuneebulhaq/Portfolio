import type { Metadata } from "next";
import { Timeline } from "@/components/sections/timeline";
import { PageHeader, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Experience",
  "Professional experience of Muhammad Muneeb Ul Haq, including machine learning and software engineering roles.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Work Experience" />
      <Section eyebrow="Employment" title="Experience">
        <Timeline detailed />
      </Section>
    </>
  );
}
