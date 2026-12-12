import Link from "next/link";
import { profile } from "@/data/profile";
import { navLinks } from "@/lib/site";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-sm tracking-[0.2em]">{profile.shortName}</p>
          <p className="mt-3 max-w-sm text-sm text-muted">{profile.positioning}</p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm md:content-start">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-muted transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap pb-8 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
