import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navLinks, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navLinks.map((l) => l.href), ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((p) => ({ url: `${siteUrl}${p === "/" ? "" : p}` }));
}
