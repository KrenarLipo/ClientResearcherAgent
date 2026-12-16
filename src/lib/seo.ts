import type { Metadata } from "next";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { defaultLocale, isSingleLocale, localePath, locales, ogLocale, type Locale } from "@/i18n";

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

/** hreflang links for a page: one per language plus x-default (English). */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(localePath(l, path));
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return languages;
}

/** Defaults for every page in a language (used by the root layouts). */
export function layoutMetadata(locale: Locale): Metadata {
  const t = ui[locale];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${t.site.roles.join(", ")}`, template: `%s | ${site.name}` },
    description: t.site.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[locale],
      description: t.site.description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Per-page metadata. `path` is the page path without the language prefix
 * ("/about"); the canonical URL and hreflang links are built from it.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  // Pages in one language only (the Albanian blog) get no hreflang links.
  const single = isSingleLocale(locale, path);
  return {
    title: { absolute: title },
    description,
    alternates: single ? { canonical: url } : { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      siteName: site.name,
      locale: ogLocale[locale],
      ...(!single && { alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]) }),
      url,
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
