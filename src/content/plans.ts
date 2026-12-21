// Client Researcher Agent plans: the one place for limits and prices.
// The lead-generation page, its structured data and (later) the agent's
// usage limits all read from here, so change numbers only in this file.

export const plans = {
  /** Free trial, to test the agent on your own market. */
  free: { priceUsd: 0, leads: 3, emails: 3 },
  /** Monthly subscription. */
  pro: {
    priceUsd: 25,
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
