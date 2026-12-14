import type { Metadata } from "next";
import { site } from "@/content/site";

export const ogImage = {
  url: "/images/alice-portrait.jpg",
  width: 662,
  height: 890,
  alt: "Alice Blade, content creator, AI agent developer and marketing strategist",
};

/** Absolute URL for a site path. The home page keeps its trailing slash. */
export function absoluteUrl(path: string) {
  return path === "/" ? `${site.url}/` : `${site.url}${path}`;
}

/**
 * Per-page metadata: an absolute title (it already ends with "| Alice Blade"),
 * description, canonical URL, and Open Graph / Twitter tags for sharing.
 */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url,
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
