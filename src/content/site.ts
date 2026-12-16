// Central site settings that are the same in every language.
// Text that changes per language (roles, tagline, description, service area,
// menu labels) lives in src/content/ui.ts.
//
// Social profiles: add them to `socials` when they exist ({ label, href }).
// They appear automatically in the footer, on the Contact page and in the structured data.

export const site = {
  name: "Alice Blade",
  domain: "aliceblade.com",
  url: "https://aliceblade.com",
  email: "aliceblade90@gmail.com",
  phone: "+355 68 608 5235",
  phoneHref: "tel:+355686085235",
  // TODO(booking): add the online booking link (e.g. Calendly or Cal.com).
  // When set, a "Pick a time" button appears on the Contact page.
  bookingUrl: "",
  // Used in structured data. The visible wording is in ui.ts (site.serviceArea).
  city: "Tirana",
  countryCode: "AL",
  areaServed: { city: "Tirana", country: "Albania" },
  // Date the content was last updated; used as <lastmod> in the sitemap.
  updated: "2026-12-16",
  socials: [] as { label: string; href: string }[],
};
