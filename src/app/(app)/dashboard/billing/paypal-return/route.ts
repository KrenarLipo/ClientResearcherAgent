// PayPal sends the user here after approving the payment (?token=<order id>).
// We capture the order and activate the matching Pro month.

import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getSession } from "@/lib/auth";
import { activateSubscription } from "@/lib/billing";
import { captureOrder } from "@/lib/paypal";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const to = (q: string) => Response.redirect(new URL(`/dashboard/billing?${q}`, url), 303);
  const session = await getSession();
  const orderId = url.searchParams.get("token");
  if (!session || !orderId) return to("failed=1");

  // The order must belong to a pending subscription of the logged-in user.
  const [sub] = await getDb()
    .select()
    .from(schema.subscriptions)
    .where(and(eq(schema.subscriptions.providerRef, orderId), eq(schema.subscriptions.userId, session.user.id)));
  if (!sub) return to("failed=1");
  if (sub.status === "active") return to("paid=1");

  const paidFor = await captureOrder(orderId).catch((err) => {
    console.error("PayPal capture failed", err);
    return null;
  });
  if (paidFor !== sub.id) return to("failed=1");

  const activated = await activateSubscription(sub.id, "paypal");
  return to(activated?.status === "active" ? "paid=1" : "failed=1");
}
