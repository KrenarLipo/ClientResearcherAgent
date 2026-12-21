import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Account area and APIs are private.
      disallow: ["/admin", "/dashboard", "/api/", "/login", "/register", "/check-email", "/forgot-password", "/reset-password"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
