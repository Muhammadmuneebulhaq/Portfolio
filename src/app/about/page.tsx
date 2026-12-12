import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Editable } from "@/components/ui/placeholder";
import { PageHeader, Section, Tags } from "@/components/ui/section";
import { education, roles } from "@/data/experience";
import { personal } from "@/data/personal";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "About",
  "Education, experience and professional interests of Muhammad Muneeb Ul Haq, AI/ML Engineer in Rawalpindi, Pakistan.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={profile.name} lead={profile.about.join(" ")} />
      <Section eyebrow="Background" title="Education and experience">
        <dl className="border-b border-line">
          <div className="grid gap-2 border-t border-line py-7 md:grid-cols-[18rem_1fr]">
            <dt className="eyebrow">Education · {education.period}</dt>
            <dd>{education.degree} — {education.school}</dd>
          </div>
          {roles.map((r) => (
            <div key={r.company} className="grid gap-2 border-t border-line py-7 md:grid-cols-[18rem_1fr]">
              <dt className="eyebrow">{r.period}</dt>
              <dd>{r.title} at {r.company}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <ButtonLink href="/experience" variant="outline">Full experience</ButtonLink>
        </div>
      </Section>
      <Section eyebrow="Interests" title="Professional interests">
        <Tags items={profile.interests} />
      </Section>
      <Section eyebrow="Method" title="How I Approach Problems">
        <div className="max-w-3xl space-y-4 text-lg text-muted">
          {personal.howIApproachProblems.map((t) => <p key={t}><Editable text={t} /></p>)}
        </div>
      </Section>
    </>
  );
}
