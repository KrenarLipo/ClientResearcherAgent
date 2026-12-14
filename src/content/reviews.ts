// Client reviews.
//
// Only add real reviews from real clients, with their permission. The reviews
// section stays hidden while this list is empty and appears automatically as
// soon as it has an entry. Invented reviews are illegal in the EU, the UK and
// the US (FTC rule on fake reviews), so never fill this with made-up quotes.

export type Review = {
  quote: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export const reviews: Review[] = [];
