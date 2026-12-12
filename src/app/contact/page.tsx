import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { CvButton } from "@/components/ui/cv-button";
import { PageHeader } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact Muhammad Muneeb Ul Haq by email, LinkedIn, GitHub or X.",
  "/contact",
);

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "github.com/Muhammadmuneebulhaq", href: profile.github },
  { label: "X", value: "x.com/MuneebTechie", href: profile.twitter },
  { label: "LinkedIn", value: "linkedin.com/in/muhammad-muneeb-ul-haq", href: profile.linkedin },
];

const cvAvailable = process.env.NEXT_PUBLIC_CV_AVAILABLE === "1";

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" lead={`Based in ${profile.location}.`} />
      <ul className="wrap py-10">
        {channels.map((c) => (
          <li key={c.label} className="border-t border-line last:border-b">
            <a
              href={c.href}
              {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-xl py-8 transition-colors hover:bg-card sm:grid-cols-[12rem_1fr_auto]"
            >
              <span className="eyebrow col-span-2 text-accent sm:col-span-1">{c.label}</span>
              <span className="text-base font-medium break-all transition-colors group-hover:text-accent sm:text-2xl">{c.value}</span>
              <ArrowUpRight aria-hidden className="size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>
      <section id="cv" aria-labelledby="cv-heading" className="wrap scroll-mt-24 py-10">
        <div className="rounded-3xl border border-line bg-card p-7 sm:p-10">
          <h2 id="cv-heading" className="text-2xl font-medium">Curriculum vitae</h2>
          {cvAvailable ? (
            <div className="mt-6"><CvButton variant="primary" /></div>
          ) : (
            <p className="mt-3 text-muted">
              The PDF is not online yet. Email{" "}
              <a className="text-accent underline underline-offset-4" href={`mailto:${profile.email}?subject=CV%20request`}>
                {profile.email}
              </a>{" "}
              to request a copy.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
