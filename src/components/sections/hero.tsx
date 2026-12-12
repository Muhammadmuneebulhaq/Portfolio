import { ArrowRight } from "lucide-react";
import { SocialLinks } from "@/components/layout/social-links";
import { ButtonLink } from "@/components/ui/button";
import { CvButton } from "@/components/ui/cv-button";
import { Tags } from "@/components/ui/section";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section aria-label="Introduction" className="texture relative overflow-hidden border-b border-line">
      <svg aria-hidden viewBox="0 0 600 600" fill="none" className="pointer-events-none absolute -top-40 -right-48 w-[44rem] max-w-none opacity-70">
        {[110, 170, 230, 290].map((r) => <circle key={r} cx="300" cy="300" r={r} stroke="#252B33" />)}
        <ellipse cx="300" cy="300" rx="290" ry="110" stroke="#76A9FA" strokeOpacity="0.25" transform="rotate(-24 300 300)" />
      </svg>
      <div className="wrap enter relative pt-20 pb-16 sm:pt-32 sm:pb-24">
        <p className="eyebrow">{profile.name.toUpperCase()}</p>
        <h1 className="mt-7 text-[2.6rem] leading-[1.05] font-medium tracking-[-0.035em] text-balance sm:text-7xl lg:text-[5.25rem]">
          <span className="block">{profile.headline[0]}</span>{" "}
          <span className="block text-muted">{profile.headline[1]}</span>
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <p className="max-w-3xl text-xl leading-relaxed text-muted sm:text-2xl">{profile.intro}</p>
          <div>
            <p className="eyebrow mb-3">Interests</p>
            <Tags items={profile.interests} />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/projects">
            Explore My Work <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          <CvButton />
        </div>
        <div className="mt-8">
          <SocialLinks />
        </div>
        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="bg-surface p-6">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-3 text-sm leading-relaxed">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
