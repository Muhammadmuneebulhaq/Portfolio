import type { Metadata } from "next";
import { profile } from "@/data/profile";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${profile.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: profile.name,
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/opengraph-image"] },
  };
}
