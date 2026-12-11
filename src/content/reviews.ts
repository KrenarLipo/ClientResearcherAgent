// Client reviews.
//
// IMPORTANT: the entries below are SAMPLES that show the layout. They display
// a "Sample review" badge on the site. Replace them with real reviews from
// real clients (with their permission) and remove `sample: true`.
// Publishing invented reviews as real is misleading to visitors and is
// illegal in many countries (e.g. EU, UK, US FTC rules).

export type Review = {
  quote: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  sample?: boolean;
};

export const reviews: Review[] = [
  {
    quote:
      "Replace this with a real client quote about content creation: what they needed, how it went and the result.",
    name: "Client name",
    role: "Role, Company",
    rating: 5,
    sample: true,
  },
  {
    quote:
      "Replace this with a real client quote about an AI agent: which task it took over and how much time it saved.",
    name: "Client name",
    role: "Role, Company",
    rating: 5,
    sample: true,
  },
  {
    quote:
      "Replace this with a real client quote about marketing: the campaign, the leads or sales it brought in.",
    name: "Client name",
    role: "Role, Company",
    rating: 5,
    sample: true,
  },
];
