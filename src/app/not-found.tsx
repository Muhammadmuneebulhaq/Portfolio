import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap enter flex min-h-[65vh] flex-col items-start justify-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-6xl">This page does not exist.</h1>
      <p className="mt-5 text-muted">The address may be mistyped, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/projects" variant="outline">View projects</ButtonLink>
      </div>
    </div>
  );
}
