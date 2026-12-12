import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { Timeline } from "@/components/sections/timeline";
import { WhyHireMeSlideshow } from "@/components/slideshow/why-hire-me";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata("Home", profile.seoDescription, "/"),
  title: { absolute: profile.seoTitle },
  openGraph: { title: profile.seoTitle, description: profile.seoDescription, url: "/", type: "website", images: ["/opengraph-image"] },
};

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
      <Section id="work" eyebrow="Projects" title="Selected Work" subtitle="Research, experiments, and engineering projects exploring intelligent systems.">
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
