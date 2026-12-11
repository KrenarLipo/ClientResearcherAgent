import type { MetadataRoute } from "next";
import { pillars } from "@/content/pillars";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/contact", ...pillars.map((p) => `/work/${p.slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }));
}
