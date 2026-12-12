import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { Timeline } from "@/components/sections/timeline";
import { WhyHireMeSlideshow } from "@/components/slideshow/why-hire-me";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { education } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata("Home", profile.seoDescription, "/"),
  title: { absolute: profile.seoTitle },
  openGraph: { title: profile.seoTitle, description: profile.seoDescription, url: "/", type: "website", images: ["/opengraph-image"] },
};

const more = (href: string, label: string) => (
  <ButtonLink href={href} variant="outline">
    {label} <ArrowRight aria-hidden className="size-4" />
  </ButtonLink>
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section id="why-hire-me" eyebrow="For recruiters" title="Why Hire Me?">
        <WhyHireMeSlideshow />
      </Section>
      <Section eyebrow="Career" title="Experience">
        <Timeline detailed />
      </Section>
      <Section eyebrow="Academic" title="Education">
        <div className="rounded-3xl border border-line bg-card p-7 sm:p-10">
          <p className="eyebrow">{education.period}</p>
          <h3 className="mt-3 text-2xl font-medium">{education.degree}</h3>
          <p className="mt-2 text-muted">{education.school}</p>
        </div>
      </Section>
      <Section id="work" eyebrow="Projects" title="Selected Work" subtitle="Research, experiments, and engineering projects exploring intelligent systems." action={more("/projects", "View All Projects")}>
        <div className="space-y-6">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </Section>
      <Section eyebrow="Toolkit" title="Technical Expertise">
        <Expertise />
      </Section>
    </>
  );
}
