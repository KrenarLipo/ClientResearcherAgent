// Card payments with Stripe Checkout. One payment = one month of Pro.
// Env: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET (test keys start with sk_test_ / whsec_).

import "server-only";
import Stripe from "stripe";
import { activateSubscription, PRO_PRICE_CENTS } from "@/lib/billing";

let client: Stripe | undefined;

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set.");
  client ??= new Stripe(key);
  return client;
}

export const stripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

export async function createProCheckout(opts: { subscriptionId: string; email: string; origin: string }) {
  return getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: opts.email,
    client_reference_id: opts.subscriptionId,
    metadata: { subscriptionId: opts.subscriptionId },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: PRO_PRICE_CENTS,
          product_data: { name: "Client Researcher Agent: Pro (1 month)" },
        },
      },
    ],
    success_url: `${opts.origin}/dashboard/billing/stripe-return?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${opts.origin}/dashboard/billing?cancelled=1`,
  });
}

/** Activate the subscription behind a paid Checkout session. Checks amount and currency. */
export async function activateFromSession(session: Stripe.Checkout.Session) {
  const id = session.metadata?.subscriptionId ?? session.client_reference_id;
  if (!id) return null;
  if (session.payment_status !== "paid") return null;
  if (session.currency !== "usd" || session.amount_total !== PRO_PRICE_CENTS) {
    console.error("Stripe amount mismatch", session.id, session.amount_total, session.currency);
    return null;
  }
  return activateSubscription(id, "stripe");
}
