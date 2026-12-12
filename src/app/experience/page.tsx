import type { Metadata } from "next";
import { Timeline } from "@/components/sections/timeline";
import { PageHeader, Section } from "@/components/ui/section";
import { education } from "@/data/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Experience",
  "Machine Learning Engineer at Green Rock, previously Software Engineering Fellow at Headstarter. BS Computer Science, FAST-NUCES.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Work and education" />
      <Section eyebrow="Employment" title="Experience">
        <Timeline detailed />
      </Section>
      <Section eyebrow="Academic" title="Education">
        <div className="rounded-3xl border border-line bg-card p-7 sm:p-10">
          <p className="eyebrow">{education.period}</p>
          <h3 className="mt-3 text-2xl font-medium">{education.degree}</h3>
          <p className="mt-2 text-muted">{education.school}</p>
        </div>
      </Section>
    </>
  );
}
