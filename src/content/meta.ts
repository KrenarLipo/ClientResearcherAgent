// Search-engine titles (50–60 characters) and descriptions (140–160 characters)
// for each page. Work pages keep theirs in pillars.ts.

export type PageMeta = { title: string; description: string };

export const metaEn: Record<"home" | "about" | "services" | "contact", PageMeta> = {
  home: {
    title: "Content Creator & AI Marketing in Tirana | Alice Blade",
    description:
      "Alice Blade creates content, builds AI agents and runs growth marketing for businesses in Tirana, Albania and beyond. Book a free discovery call today.",
  },
  about: {
    title: "About Alice Blade – Content Creator & AI Agent Developer",
    description:
      "Meet Alice Blade, a content creator, AI agent developer and marketing strategist based in Tirana, Albania. See how she works and book a free call.",
  },
  services: {
    title: "Content, AI Agents & Marketing Services | Alice Blade",
    description:
      "Content creation packages, custom AI agents and growth marketing from Alice Blade in Tirana, Albania. Compare the services and book a free discovery call.",
  },
  contact: {
    title: "Contact Alice Blade – Book a Free Discovery Call in Tirana",
    description:
      "Contact Alice Blade in Tirana, Albania by phone or email. Book a free 30-minute discovery call about content, AI agents or marketing. Reply within one day.",
  },
};
