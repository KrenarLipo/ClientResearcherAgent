// Client Researcher Agent plans: the one place for limits and prices.
// The lead-generation page, its structured data and (later) the agent's
// usage limits all read from here, so change numbers only in this file.

export const plans = {
  /**
   * Free trial, valid for the first month only:
   * - `leads`: fully researched potential clients, each with a drafted email (`emails`);
   * - `basicLeads`: a basic Google Maps search (listing info only: name, address,
   *   phone, website, rating), with no detailed research and no emails.
   */
  free: { priceUsd: 0, months: 1, leads: 3, emails: 3, basicLeads: 50 },
  /** Monthly subscription. */
  pro: {
    priceUsd: 30,
    leadsPerMonth: 150,
    emailsPerMonth: 20,
    /** Emails beyond the monthly limit: from this price each, more for longer emails and more follow-ups. */
    extraEmailFromUsd: 0.1,
  },
  /** Custom volumes or a custom agent: price on request. */
  custom: {},
} as const;

export type PlanId = keyof typeof plans;

export const usd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
