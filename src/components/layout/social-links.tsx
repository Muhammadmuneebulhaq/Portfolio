import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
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
              className="inline-flex items-center gap-1.5 py-1 text-muted transition-colors hover:text-accent"
            >
              {label} <Icon aria-hidden className="size-3.5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
