"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CvButton } from "@/components/ui/cv-button";
import { profile } from "@/data/profile";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-medium tracking-[0.2em]" onClick={() => setOpen(false)}>
          {profile.shortName}
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          <ul className="mr-4 flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={l.href === "/contact"
                    ? "block rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent"
                    : `relative block px-3 py-2 text-sm transition-colors hover:text-ink ${isActive(l.href) ? "text-ink" : "text-muted"}`}
                >
                  {l.label}
                  {l.href !== "/contact" && isActive(l.href) && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-px h-px bg-accent" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <CvButton small />
        </div>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="enter border-t border-line md:hidden">
          <ul className="wrap py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={l.href === "/contact"
                    ? "my-2 inline-flex rounded-full bg-ink px-5 py-3 text-base font-medium text-bg transition-colors hover:bg-accent"
                    : `block py-3 text-lg ${isActive(l.href) ? "text-accent" : "text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap pb-5">
            <CvButton onClick={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
