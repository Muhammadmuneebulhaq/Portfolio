import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.github },
  { label: "X", href: profile.twitter },
  { label: "LinkedIn", href: profile.linkedin },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {links.map(({ label, href }) => {
        const external = href.startsWith("http");
        const Icon = external ? ArrowUpRight : Mail;
        return (
          <li key={label}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {label} <Icon aria-hidden className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
