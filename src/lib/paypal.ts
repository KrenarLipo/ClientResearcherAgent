// PayPal payments (Orders API v2). One payment = one month of Pro.
// Env: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_ENV ("sandbox" or "live").

import "server-only";
import { PRO_PRICE_CENTS } from "@/lib/billing";

const base = () =>
  process.env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";

export const paypalConfigured = () => Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);

async function token() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString("base64");
  const res = await fetch(`${base()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayPal auth failed: ${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

const amount = (PRO_PRICE_CENTS / 100).toFixed(2);

/** Creates an order and returns its id and the PayPal page to approve it. */
export async function createProOrder(opts: { subscriptionId: string; origin: string }) {
  const res = await fetch(`${base()}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await token()}`, "Content-Type": "application/json", "PayPal-Request-Id": opts.subscriptionId },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: opts.subscriptionId,
          custom_id: opts.subscriptionId,
          description: "Client Researcher Agent: Pro (1 month)",
          amount: { currency_code: "USD", value: amount },
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            brand_name: "Alice Blade",
            user_action: "PAY_NOW",
            shipping_preference: "NO_SHIPPING",
            return_url: `${opts.origin}/dashboard/billing/paypal-return`,
            cancel_url: `${opts.origin}/dashboard/billing?cancelled=1`,
          },
        },
      },
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayPal order failed: ${res.status} ${await res.text()}`);
  const order = (await res.json()) as { id: string; links: { rel: string; href: string }[] };
  const approve = order.links.find((l) => l.rel === "payer-action" || l.rel === "approve")?.href;
  if (!approve) throw new Error("PayPal order has no approval link.");
  return { id: order.id, approveUrl: approve };
}

/** Captures an approved order. Returns the subscription id if the full amount was paid. */
export async function captureOrder(orderId: string) {
  const res = await fetch(`${base()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { Authorization: `Bearer ${await token()}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  const data = (await res.json()) as {
    status?: string;
    purchase_units?: { payments?: { captures?: { status: string; custom_id?: string; amount: { currency_code: string; value: string } }[] } }[];
  };
  const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
  if (data.status !== "COMPLETED" || !capture || capture.status !== "COMPLETED") return null;
  if (capture.amount.currency_code !== "USD" || capture.amount.value !== amount) {
    console.error("PayPal amount mismatch", orderId, capture.amount);
    return null;
  }
  return capture.custom_id ?? null;
}
