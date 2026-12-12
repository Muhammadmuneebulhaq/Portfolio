import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { Expertise } from "@/components/sections/expertise";
import { Hero } from "@/components/sections/hero";
import { ResearchGrid } from "@/components/sections/research-grid";
import { Timeline } from "@/components/sections/timeline";
import { WhyHireMeSlideshow } from "@/components/slideshow/why-hire-me";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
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
      <Section id="work" eyebrow="Projects" title="Selected Work" subtitle="Research, experiments, and engineering projects exploring intelligent systems." action={more("/projects", "View All Projects")}>
        <div className="space-y-6">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </Section>
      <Section eyebrow="Career" title="Experience" action={more("/experience", "Full experience")}>
        <Timeline />
      </Section>
      <Section eyebrow="Toolkit" title="Technical Expertise">
        <Expertise />
      </Section>
      <Section eyebrow="Research interests" title="Areas of Exploration">
        <ResearchGrid />
      </Section>
      <Section eyebrow="Background" title="About" action={more("/about", "Read More")}>
        <div className="reveal max-w-3xl space-y-4 text-xl leading-relaxed text-muted sm:text-2xl">
          {profile.about.map((t) => <p key={t}>{t}</p>)}
        </div>
      </Section>
      <Section id="why-hire-me" eyebrow="For recruiters" title="Why Hire Me?">
        <WhyHireMeSlideshow />
      </Section>
    </>
  );
}
