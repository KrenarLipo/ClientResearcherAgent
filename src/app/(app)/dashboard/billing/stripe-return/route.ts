// Stripe sends the user here after Checkout. Activation also happens through
// the webhook; whichever arrives first wins (activation is idempotent).

import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getSession } from "@/lib/auth";
import { activateFromSession, getStripe } from "@/lib/stripe";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const to = (q: string) => Response.redirect(new URL(`/dashboard/billing?${q}`, url), 303);
  const session = await getSession();
  const id = url.searchParams.get("session_id");
  if (!session || !id) return to("failed=1");

  const checkout = await getStripe().checkout.sessions.retrieve(id).catch(() => null);
  const subId = checkout?.metadata?.subscriptionId;
  if (!checkout || !subId) return to("failed=1");

  // The payment must belong to the logged-in user.
  const [own] = await getDb()
    .select({ id: schema.subscriptions.id })
    .from(schema.subscriptions)
    .where(and(eq(schema.subscriptions.id, subId), eq(schema.subscriptions.userId, session.user.id)));
  if (!own) return to("failed=1");

  const sub = await activateFromSession(checkout);
  return to(sub?.status === "active" ? "paid=1" : "failed=1");
}
