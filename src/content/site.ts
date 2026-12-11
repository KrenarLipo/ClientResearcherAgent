// Central site settings. Edit these values; every page reads from here.
// TODO before launch: replace the placeholder phone number and confirm the email.

export const site = {
  name: "Alice Blade",
  domain: "aliceblade.com",
  url: "https://aliceblade.com",
  role: "Content Creator · AI Agent Developer · Marketing Strategist",
  roles: ["Content Creator", "AI Agent Developer", "Marketing Strategist"],
  tagline: "Content that gets seen. AI that does the work. Marketing that brings clients.",
  description:
    "Alice Blade creates content, builds AI agents and runs marketing for businesses that want more customers.",
  email: "hello@aliceblade.com",
  phone: "+00 000 000 000", // placeholder
  phoneHref: "tel:+00000000000", // placeholder
  location: "Available worldwide · Remote",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "YouTube", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Content", href: "/work/content-creation" },
  { label: "AI Agents", href: "/work/ai-agents" },
  { label: "Marketing", href: "/work/marketing" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
] as const;
