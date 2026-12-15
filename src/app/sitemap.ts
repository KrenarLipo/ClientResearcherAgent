import type { MetadataRoute } from "next";
import { pillarSlugs } from "@/content";
import { leadAgentPath } from "@/content/leadAgent";
import { site } from "@/content/site";
import { localePath, locales } from "@/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

/** Every page in every language, each with its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", leadAgentPath, "/about", "/services", "/contact", ...pillarSlugs.map((slug) => `/work/${slug}`)];
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified: site.updated,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
