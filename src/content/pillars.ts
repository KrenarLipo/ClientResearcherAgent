// The three areas of work. Each one gets a section on the home page
// and its own project page at /work/<slug>.
//
// Projects marked `sample: true` are example entries that show the layout.
// They display a "Sample" badge on the site. Replace them with real work
// (or delete them) before launch.

export type Project = {
  title: string;
  client: string;
  summary: string;
  outcome: string;
  tags: string[];
  status?: "Live" | "In development";
  sample?: boolean;
};

export type Pillar = {
  slug: string;
  number: string;
  title: string;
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
    kicker: "Be seen by the right people",
    intro: "Short-form video, photography and copy that make a brand recognisable and give people a reason to follow.",
    description:
      "I plan, shoot, write and publish content that fits each platform: Reels, TikTok, YouTube Shorts, LinkedIn and websites. Every piece has one job: move a viewer one step closer to becoming a customer.",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Camera on a tripod, ring light and smartphone on a gimbal in a dark studio",
    capabilities: [
      "Short-form video (Reels, TikTok, Shorts)",
      "Brand photography direction",
      "Content calendars & strategy",
      "Copywriting for social & web",
      "Personal brand building",
    ],
    projects: [
      {
        title: "30-day short-form launch",
        client: "Local fitness studio",
        summary: "A month of daily Reels and TikToks introducing the coaches, the space and member stories.",
        outcome: "Replace with the real result, e.g. follower growth or trial sign-ups.",
        tags: ["Reels", "TikTok", "Strategy"],
        sample: true,
      },
      {
        title: "Founder personal brand",
        client: "B2B software founder",
        summary: "Weekly LinkedIn posts and carousels turning the founder's expertise into inbound leads.",
        outcome: "Replace with the real result.",
        tags: ["LinkedIn", "Copywriting"],
        sample: true,
      },
      {
        title: "Product photography & launch content",
        client: "Skincare brand",
        summary: "Art direction for a product shoot plus launch-week content across Instagram and the website.",
        outcome: "Replace with the real result.",
        tags: ["Photography", "Launch"],
        sample: true,
      },
    ],
  },
  {
    slug: "ai-agents",
    number: "02",
    title: "AI Agent Development",
    kicker: "Let AI do the repetitive work",
    intro: "Custom AI agents that research, write, answer and follow up, so a small team can do the work of a large one.",
    description:
      "I design and build AI agents around real business tasks: finding leads, researching prospects, drafting outreach, answering customer questions and keeping a CRM up to date. They run in the background and hand the results to you.",
    image: "/images/topics/ai-agents.jpg",
    imageAlt: "Laptop showing a glowing network of connected nodes",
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
      {
        title: "24/7 website assistant",
        client: "Dental clinic",
        summary: "A chat assistant that answers common questions and books appointments outside opening hours.",
        outcome: "Replace with the real result.",
        tags: ["Chatbot", "Bookings"],
        sample: true,
      },
      {
        title: "Content repurposing pipeline",
        client: "Podcast network",
        summary: "An automation that turns each episode into clips, show notes, a newsletter and social posts.",
        outcome: "Replace with the real result.",
        tags: ["Automation", "Content"],
        sample: true,
      },
    ],
  },
  {
    slug: "marketing",
    number: "03",
    title: "Marketing",
    kicker: "Turn attention into customers",
    intro: "Strategy, campaigns and funnels that connect your content to sales, measured on results instead of likes.",
    description:
      "I build the full path from first impression to paying customer: positioning, paid and organic campaigns, landing pages, email sequences and reporting. You always know what is working and what it costs.",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Tablet with a rising growth chart, campaign moodboard and a sketched sales funnel",
    capabilities: [
      "Marketing strategy & positioning",
      "Paid social campaigns (Meta, TikTok, LinkedIn)",
      "Landing pages & funnels",
      "Email marketing",
      "Analytics & reporting",
    ],
    projects: [
      {
        title: "Lead generation funnel",
        client: "Real estate agency",
        summary: "Meta ads, a landing page and an email follow-up sequence for property valuation leads.",
        outcome: "Replace with the real result, e.g. cost per lead.",
        tags: ["Meta Ads", "Funnel", "Email"],
        sample: true,
      },
      {
        title: "Brand repositioning",
        client: "Family restaurant group",
        summary: "New messaging, menu photography and a local campaign to reach a younger audience.",
        outcome: "Replace with the real result.",
        tags: ["Positioning", "Local"],
        sample: true,
      },
      {
        title: "E-commerce growth sprint",
        client: "Fashion boutique",
        summary: "Ninety days of creative testing, retargeting and email flows to grow online sales.",
        outcome: "Replace with the real result.",
        tags: ["E-commerce", "Ads", "Email"],
        sample: true,
      },
    ],
  },
];

export function getPillar(slug: string) {
  return pillars.find((p) => p.slug === slug);
}
