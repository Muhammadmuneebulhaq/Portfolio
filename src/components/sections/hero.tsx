import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SocialLinks } from "@/components/layout/social-links";
import { ButtonLink } from "@/components/ui/button";
import { CvButton } from "@/components/ui/cv-button";
import { Tags } from "@/components/ui/section";
import { HighlightedText } from "@/components/ui/highlighted-text";
import { profile } from "@/data/profile";

/** Put your photo here: public/images/profile.png (square works best). */
const PHOTO = "/images/Me.png";

function HeroPhoto() {
  return (
    <div className="absolute top-2 right-5 size-16 sm:top-4 sm:size-36">
      {/* Partial blue ring around the photo */}
      <svg aria-hidden viewBox="0 0 100 100" fill="none" className="absolute -inset-[7%] -rotate-45">
        <circle cx="50" cy="50" r="48.5" stroke="#76A9FA" strokeWidth="1.5" strokeLinecap="round" pathLength="100" strokeDasharray="72 28" />
      </svg>
      {/* Blue disc: shows behind the photo if it has a transparent background */}
      <div className="relative size-full overflow-hidden rounded-full border-2 border-accent bg-accent shadow-[0_0_48px_-8px_rgb(118_169_250/0.55)]">
        <Image src={PHOTO} alt={`Portrait of ${profile.name}`} fill sizes="(min-width: 640px) 144px, 64px" preload className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-label="Introduction" className="texture relative overflow-hidden border-b border-line">
      <svg aria-hidden viewBox="0 0 600 600" fill="none" className="pointer-events-none absolute -top-40 -right-48 w-[44rem] max-w-none opacity-70">
        {[110, 170, 230, 290].map((r) => <circle key={r} cx="300" cy="300" r={r} stroke="#252B33" />)}
        <ellipse cx="300" cy="300" rx="290" ry="110" stroke="#76A9FA" strokeOpacity="0.25" transform="rotate(-24 300 300)" />
      </svg>
      <div className="wrap enter relative pt-20 pb-16 sm:pt-32 sm:pb-24">
        <HeroPhoto />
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
        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {profile.facts.map((f) => (
            <div key={f.label} className="relative bg-surface p-6 sm:p-8">
              <span aria-hidden className="absolute top-0 left-0 h-full w-1 bg-accent" />
              <dt className="font-mono text-xs font-medium tracking-[0.16em] text-accent uppercase">{f.label}</dt>
              <dd className="mt-4 text-xl leading-snug font-medium text-ink sm:text-2xl">
                <HighlightedText
                  text={f.value}
                  highlights={[
                    "Machine Learning Engineer",
                    "Green Rock",
                    "BS Computer Science",
                    "FAST-NUCES",
                  ]}
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}