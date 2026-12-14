// The three areas of work. Each one gets a section on the home page
// and its own project page at /work/<slug>.
//
// Only list real projects. A pillar with no projects shows a short
// "case studies coming soon" note instead of the project grid.

export type Project = {
  title: string;
  client: string;
  summary: string;
  outcome: string;
  tags: string[];
  status?: "Live" | "In development";
};

export type Pillar = {
  slug: string;
  number: string;
  title: string;
  /** Search-engine title (50–60 characters) and description (140–160). */
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  intro: string;
  description: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  projects: Project[];
};

export const pillars: Pillar[] = [
  {
    slug: "content-creation",
    number: "01",
    title: "Content Creation",
    seoTitle: "Content Creation – Reels, TikTok & Shorts | Alice Blade",
    seoDescription:
      "Short-form video, brand photography and social copy by Alice Blade, a content creator in Tirana, Albania. See how she works and book a free content call.",
    kicker: "Be seen by the right people",
    intro: "Short-form video, photography and copy that make a brand recognisable and give people a reason to follow.",
    description:
      "I plan, shoot, write and publish content that fits each platform: Reels, TikTok, YouTube Shorts, LinkedIn and websites. Every piece has one job: move a viewer one step closer to becoming a customer.",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Content creation studio with a camera on a tripod, a ring light and a smartphone on a gimbal for filming Reels and TikToks",
    capabilities: [
      "Short-form video (Reels, TikTok, Shorts)",
      "Brand photography direction",
      "Content calendars & strategy",
      "Copywriting for social & web",
      "Personal brand building",
    ],
    projects: [],
  },
  {
    slug: "ai-agents",
    number: "02",
    title: "AI Agent Development",
    seoTitle: "AI Agent Development for Small Businesses | Alice Blade",
    seoDescription:
      "Custom AI agents for lead research, outreach and customer support, built by Alice Blade in Tirana, Albania. See the Client Researcher Agent. Book a call.",
    kicker: "Let AI do the repetitive work",
    intro: "Custom AI agents that research, write, answer and follow up, so a small team can do the work of a large one.",
    description:
      "I design and build AI agents around real business tasks: finding leads, researching prospects, drafting outreach, answering customer questions and keeping a CRM up to date. They run in the background and hand the results to you.",
    image: "/images/topics/ai-agents.jpg",
    imageAlt: "Laptop showing a glowing network of connected nodes, representing AI agents that research leads and automate work",
    capabilities: [
      "Lead research & outreach agents",
      "Customer support assistants",
      "Workflow automation",
      "CRM & email integrations",
      "Custom GPT / Claude solutions",
    ],
    projects: [
      {
        title: "Client Researcher Agent",
        client: "Appamora business suite",
        summary:
          "An AI agent that finds potential customers by business type, studies their website and social media, and prepares personalised emails and contact messages ready to send.",
        outcome: "Being built now. It will be available on this site.",
        tags: ["AI agent", "Lead generation", "Outreach"],
        status: "In development",
      },
    ],
  },
  {
    slug: "marketing",
    number: "03",
    title: "Marketing",
    seoTitle: "Growth Marketing – Campaigns & Sales Funnels | Alice Blade",
    seoDescription:
      "Growth marketing by Alice Blade in Tirana, Albania: strategy, paid social campaigns, landing pages and email that turn attention into customers. Book a call.",
    kicker: "Turn attention into customers",
    intro: "Strategy, campaigns and funnels that connect your content to sales, measured on results instead of likes.",
    description:
      "I build the full path from first impression to paying customer: positioning, paid and organic campaigns, landing pages, email sequences and reporting. You always know what is working and what it costs.",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Marketing desk with a tablet showing a rising growth chart, a campaign moodboard and a sketched sales funnel",
    capabilities: [
      "Marketing strategy & positioning",
      "Paid social campaigns (Meta, TikTok, LinkedIn)",
      "Landing pages & funnels",
      "Email marketing",
      "Analytics & reporting",
    ],
    projects: [],
  },
];

export function getPillar(slug: string) {
  return pillars.find((p) => p.slug === slug);
}
