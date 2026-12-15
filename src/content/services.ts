// Service packages. Prices are left as "On request" until you set them.

export type Service = {
  title: string;
  /** schema.org serviceType, used in structured data. */
  serviceType: string;
  pillar: string; // pillar slug
  image: string;
  imageAlt: string;
  summary: string;
  includes: string[];
  price: string;
};

export const servicesEn: Service[] = [
  {
    title: "Content Package",
    serviceType: "Influencer and content marketing",
    pillar: "content-creation",
    image: "/images/topics/content-creation.jpg",
    imageAlt: "Camera, ring light and smartphone on a gimbal set up to film short-form video for a content package",
    summary: "A steady flow of on-brand content for your social channels, planned and produced for you.",
    includes: ["Monthly content plan", "Short-form videos", "Captions & copywriting", "Publishing schedule"],
    price: "On request",
  },
  {
    title: "Custom AI Agent",
    serviceType: "AI lead generation and AI agent development",
    pillar: "ai-agents",
    image: "/images/topics/ai-agents.jpg",
    imageAlt: "Laptop showing a network of connected nodes, representing a custom AI agent built for a business task",
    summary: "An AI agent built around one task in your business, from first idea to running in production.",
    includes: ["Discovery & process mapping", "Agent design & build", "Integration with your tools", "Training & handover"],
    price: "On request",
  },
  {
    title: "Growth Marketing",
    serviceType: "Digital marketing",
    pillar: "marketing",
    image: "/images/topics/marketing.jpg",
    imageAlt: "Tablet with a rising growth chart next to a campaign moodboard and a sales funnel sketch for growth marketing",
    summary: "Strategy and campaigns that bring in leads and customers, with clear monthly reporting.",
    includes: ["Strategy & positioning", "Ad campaigns", "Landing pages & email", "Monthly reporting"],
    price: "On request",
  },
];

export type Step = { step: string; title: string; text: string };

export const processEn: Step[] = [
  { step: "01", title: "Discovery call", text: "A free 30-minute call to understand your business, your customers and your goals." },
  { step: "02", title: "Plan", text: "A clear proposal: what we will do, how long it takes and what it costs. No surprises." },
  { step: "03", title: "Build & launch", text: "Content produced, agents built, campaigns launched, with you approving each step." },
  { step: "04", title: "Measure & improve", text: "Regular reports on what is working, and continuous improvement month by month." },
];
