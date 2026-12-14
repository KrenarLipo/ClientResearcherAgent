// Frequently asked questions. Each list is shown on its page and also sent to
// search engines as FAQPage structured data, so keep them true and visible.

export type Faq = { q: string; a: string };

export const homeFaqsEn: Faq[] = [
  {
    q: "What does Alice Blade do?",
    a: "I create content, build AI agents and run growth marketing. Content gets your business seen, AI agents take over repetitive work such as lead research and follow-ups, and marketing turns that attention into customers.",
  },
  {
    q: "Who do you work with?",
    a: "Small and medium-sized businesses, founders and personal brands that want more customers without hiring three different specialists. Many clients start with one service and add the others later.",
  },
  {
    q: "Where are you based?",
    a: "In Tirana, Albania. I meet clients in Tirana in person and work remotely with businesses in the rest of Albania and abroad.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope. Content and a first AI agent usually go live within a few weeks. Marketing campaigns need a few more weeks of testing to find what works. Your proposal includes a timeline before any work starts.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute discovery call by phone or email. We talk about your business and your goals, and you then receive a clear proposal with scope, timeline and price.",
  },
];

export const servicesFaqsEn: Faq[] = [
  {
    q: "Do I need all three services?",
    a: "No. Many clients start with one, for example content or a single AI agent, and add more once they see results.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the scope. After a free discovery call you get a fixed proposal with a clear price before any work begins.",
  },
  {
    q: "How long until I see results?",
    a: "Content and AI agents usually go live within a few weeks. Marketing campaigns need a few weeks of testing to find what works best for your audience.",
  },
  {
    q: "Do you only work with businesses in Tirana?",
    a: "No. I am based in Tirana, Albania and meet local clients in person. Businesses elsewhere in Albania and abroad work with me remotely, with calls scheduled around their time zone.",
  },
  {
    q: "Will I own the content and the AI agent?",
    a: "Yes. Everything created for you is yours, and I hand over the documentation so your team can run it.",
  },
];
