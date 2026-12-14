// Central site settings. Edit these values; every page reads from here.
// Social profiles: add them to `socials` when they exist ({ label, href }).
// They appear automatically in the footer, on the Contact page and in the structured data.

export const site = {
  name: "Alice Blade",
  domain: "aliceblade.com",
  url: "https://aliceblade.com",
  role: "Content Creator · AI Agent Developer · Marketing Strategist",
  roles: ["Content Creator", "AI Agent Developer", "Marketing Strategist"],
  tagline: "Content that gets seen. AI that does the work. Marketing that brings clients.",
  description:
    "Alice Blade creates content, builds AI agents and runs marketing for businesses in Tirana, Albania and beyond that want more customers.",
  email: "aliceblade90@gmail.com",
  phone: "+355 68 608 5235",
  phoneHref: "tel:+355686085235",
  // TODO(booking): add the online booking link (e.g. Calendly or Cal.com).
  // When set, a "Pick a time" button appears on the Contact page.
  bookingUrl: "",
  // Service area. Keep this wording identical everywhere (and on the Google Business Profile).
  city: "Tirana",
  country: "Albania",
  countryCode: "AL",
  serviceArea: "Tirana, Albania",
  location: "Based in Tirana, Albania · Remote projects welcome",
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { label: "Content", href: "/work/content-creation" },
  { label: "AI Agents", href: "/work/ai-agents" },
  { label: "Marketing", href: "/work/marketing" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
] as const;
