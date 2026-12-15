// The three areas of work. Each one gets a section on the home page
// and its own project page at /work/<slug>.
//
// Only list real projects. A pillar with no projects shows a short
// "case studies coming soon" note instead of the project grid.
//
// TODO(projects): add real case studies to each pillar: the client's problem,
// what was done and the result (with real numbers, and the client's permission).

export type Project = {
  title: string;
  client: string;
  summary: string;
  outcome: string;
  tags: string[];
  /** Shown as a badge, e.g. "In development". */
  status?: string;
  /** Optional page with more detail, e.g. the product page. */
  link?: { label: string; path: string };
};

export type Pillar = {
  slug: string;
  number: string;
  title: string;
  /** Search-engine title (50–60 characters) and description (140–160). */
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  /** Heading of the contact banner at the bottom of the page. */
  ctaTitle: string;
  intro: string;
  description: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  /** Who this area is for (one short paragraph). */
  audience: string;
  /** Common problems and how they are solved. */
  problems: { problem: string; approach: string }[];
  /** How a project in this area runs. */
  steps: { title: string; text: string }[];
  projects: Project[];
};

export const pillarsEn: Pillar[] = [
  {
    slug: "content-creation",
    number: "01",
    title: "Content & Influencer Marketing",
    seoTitle: "Influencer Marketing & Content Creation | Alice Blade",
    seoDescription:
      "Influencer marketing, Reels, TikTok and UGC video from Alice Blade in Tirana, Albania. Content that makes people follow, trust and buy. Book a free call today.",
    kicker: "Be seen by the right people",
    ctaTitle: "Need help with content or influencer marketing?",
    intro: "Short-form video, photography and copy that make a brand recognisable and give people a reason to follow.",
    description:
      "I plan, shoot, write and publish content that fits each platform: Reels, TikTok, YouTube Shorts, LinkedIn and websites. Every piece has one job: move a viewer one step closer to becoming a customer.",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Content creation studio with a camera on a tripod, a ring light and a smartphone on a gimbal for filming Reels and TikToks",
    capabilities: [
      "Influencer marketing campaigns",
      "Short-form video (Reels, TikTok, Shorts)",
      "UGC videos for ads",
      "Brand photography direction",
      "Content calendars & strategy",
      "Copywriting for social & web",
      "Personal brand building",
    ],
    audience:
      "For businesses and personal brands in Tirana and beyond that post irregularly, get little reach, or simply have no time to plan and film content themselves.",
    problems: [
      {
        problem: "You post, but nobody engages.",
        approach:
          "Content starts from your customers: what they search for, what they ask you and what makes them buy. Every video and post answers one of those questions, so it attracts people who can become clients, not just views.",
      },
      {
        problem: "There is no time to plan and film.",
        approach:
          "You get a monthly content plan, batch filming sessions and ready-to-publish videos with captions. One session with you produces weeks of content.",
      },
      {
        problem: "Your brand looks different on every platform.",
        approach:
          "A clear visual style, tone of voice and set of formats for Reels, TikTok, YouTube Shorts and LinkedIn, so people recognise you wherever they see you.",
      },
      {
        problem: "Influencer collaborations don't bring sales.",
        approach:
          "Influencer campaigns are planned around your customers: creators whose audience matches yours, a clear brief for each collaboration, and tracked links or codes, so you see which partnerships bring sales and which only bring likes.",
      },
      {
        problem: "You never know what to post next.",
        approach:
          "A library of proven formats and a list of topics drawn from your customers' real questions, refreshed every month, so you never start from a blank page.",
      },
    ],
    steps: [
      {
        title: "Audit & plan",
        text: "A review of your current channels and competitors, then a content plan with themes, formats and a publishing calendar.",
      },
      {
        title: "Film & write",
        text: "Batch filming in Tirana, or remote production from your own footage, plus scripts, hooks and captions for each platform.",
      },
      {
        title: "Publish & measure",
        text: "Content goes out on schedule. Each month we review reach, engagement and enquiries, and adjust the plan.",
      },
    ],
    projects: [],
  },
  {
    slug: "ai-agents",
    number: "02",
    title: "AI Agent Development",
    seoTitle: "AI Agents for Lead Generation & Research | Alice Blade",
    seoDescription:
      "AI agents that find leads, research potential clients and draft outreach, built by Alice Blade in Tirana, Albania. See our Client Researcher Agent. Book a call.",
    kicker: "Let AI do the repetitive work",
    ctaTitle: "Want an AI agent for your business?",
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
    audience:
      "For small teams that lose hours every week to repetitive work: finding leads, researching prospects, answering the same questions and copying data between tools.",
    problems: [
      {
        problem: "Finding new clients takes hours every week.",
        approach:
          "A lead research agent finds businesses that match your ideal customer, studies their website and social media, and prepares a short brief and a first message for each one. The Client Researcher Agent below is built for exactly this.",
      },
      {
        problem: "Customers ask the same questions all day.",
        approach:
          "A support assistant that knows your services, prices and policies answers common questions on your website or messaging apps, and passes complex cases to a person.",
      },
      {
        problem: "Your data lives in too many places.",
        approach:
          "Automations that connect your forms, email, spreadsheets and CRM, so new leads and orders land in the right place without copy and paste.",
      },
      {
        problem: "You want to use AI but don't know where to start.",
        approach:
          "We start small: one task with a clear before and after, so you can see the time saved before investing in more agents.",
      },
    ],
    steps: [
      {
        title: "Map the process",
        text: "We pick one task, write down every step a person does today, and agree what the agent should do and what stays with your team.",
      },
      {
        title: "Build & test",
        text: "I build the agent, connect it to your tools and test it on real examples until the results are reliable.",
      },
      {
        title: "Launch & hand over",
        text: "The agent goes live with monitoring, and your team gets documentation and training to work with it.",
      },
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
        link: { label: "See the AI lead generation agent", path: "/ai-lead-generation" },
      },
    ],
  },
  {
    slug: "marketing",
    number: "03",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing in Tirana – Social & Ads | Alice Blade",
    seoDescription:
      "Digital marketing from Alice Blade in Tirana, Albania: social media marketing, paid ads, landing pages and email that turn attention into customers. Contact us.",
    kicker: "Turn attention into customers",
    ctaTitle: "Need help with marketing?",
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
    audience:
      "For businesses with a product people like that now need a steady flow of leads and customers, and clear numbers on what each channel brings in. If you rely on word of mouth or the occasional boosted post, a structured plan makes the biggest difference.",
    problems: [
      {
        problem: "Ads cost money, but you can't see the return.",
        approach:
          "Tracking is set up before any budget is spent, so every campaign reports leads, cost per lead and sales, not only clicks and likes.",
      },
      {
        problem: "Visitors reach your website and leave.",
        approach:
          "Focused landing pages with one offer and one call to action, tested and improved until more visitors turn into enquiries.",
      },
      {
        problem: "Leads go cold after the first contact.",
        approach:
          "Email and message follow-ups that keep the conversation going until the lead is ready to buy, without you having to remember who to call.",
      },
      {
        problem: "You don't know which channel works best.",
        approach:
          "Small, measured tests across channels before any large spend. Within a few weeks you see which audience, message and platform bring customers at the best cost, and the budget follows the results.",
      },
    ],
    steps: [
      {
        title: "Strategy",
        text: "Positioning, target audience, offer and channel plan, with clear goals for the first three months.",
      },
      {
        title: "Campaigns",
        text: "Ads on Meta, TikTok or LinkedIn, landing pages and email sequences, launched as small tests first.",
      },
      {
        title: "Report & scale",
        text: "Monthly reports in plain language. What works gets more budget; what doesn't gets changed or stopped.",
      },
    ],
    projects: [],
  },
];

