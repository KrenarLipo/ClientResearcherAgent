// Search-engine titles (50–60 characters) and descriptions (140–160 characters)
// for each page. Work pages keep theirs in pillars.ts.

export type PageMeta = { title: string; description: string };

export const metaEn: Record<"home" | "about" | "services" | "contact", PageMeta> = {
  home: {
    title: "Marketing, Influencers & AI Lead Generation | Alice Blade",
    description:
      "Digital marketing, influencer content and AI lead generation from Tirana, Albania. Alice Blade helps businesses get seen and win new clients. Book a free call.",
  },
  about: {
    title: "About Alice Blade – Content Creator & AI Agent Developer",
    description:
      "Meet Alice Blade, a content creator, AI agent developer and marketing strategist based in Tirana, Albania. See how she works and book a free call.",
  },
  services: {
    title: "Marketing, Influencer & AI Agent Services | Alice Blade",
    description:
      "Influencer and content packages, AI lead generation agents and digital marketing from Alice Blade in Tirana, Albania. Compare services and book a free call.",
  },
  contact: {
    title: "Contact Alice Blade – Book a Free Discovery Call in Tirana",
    description:
      "Contact Alice Blade in Tirana, Albania by phone or email. Book a free 30-minute discovery call about content, AI agents or marketing. Reply within one day.",
  },
};
