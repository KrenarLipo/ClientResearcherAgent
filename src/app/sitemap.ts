import type { MetadataRoute } from "next";
import { pillarSlugs } from "@/content";
import { postsSq } from "@/content/blog.sq";
import { leadAgentPath } from "@/content/leadAgent";
import { site } from "@/content/site";
import { localePath, locales } from "@/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

/** Every page in every language, each with its hreflang alternates, plus the Albanian blog. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", leadAgentPath, "/about", "/services", "/contact", ...pillarSlugs.map((slug) => `/work/${slug}`)];
  const pages = locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified: site.updated,
      alternates: { languages: languageAlternates(path) },
    })),
  );
  const blog = [
    { url: absoluteUrl(localePath("sq", "/blog")), lastModified: postsSq[0]?.dateModified ?? site.updated },
    ...postsSq.map((p) => ({ url: absoluteUrl(localePath("sq", `/blog/${p.slug}`)), lastModified: p.dateModified })),
  ];
  return [...pages, ...blog];
}
