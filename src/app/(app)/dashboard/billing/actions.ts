"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createPending, PRO_PRICE_CENTS, setProviderRef } from "@/lib/billing";
import { emailHtml, sendEmail } from "@/lib/email";
import { createProCheckout, stripeConfigured } from "@/lib/stripe";
import { createProOrder, paypalConfigured } from "@/lib/paypal";

async function origin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

/** Start paying for one month of Pro with the chosen method. */
export async function payPro(formData: FormData) {
  const user = await requireUser();
  const method = formData.get("method");

  if (method === "stripe" && stripeConfigured()) {
    const sub = await createPending({ userId: user.id, plan: "pro", method: "stripe", amountCents: PRO_PRICE_CENTS });
    const session = await createProCheckout({ subscriptionId: sub.id, email: user.email, origin: await origin() });
    await setProviderRef(sub.id, session.id);
    redirect(session.url!);
  }

  if (method === "paypal" && paypalConfigured()) {
    const sub = await createPending({ userId: user.id, plan: "pro", method: "paypal", amountCents: PRO_PRICE_CENTS });
    const order = await createProOrder({ subscriptionId: sub.id, origin: await origin() });
    await setProviderRef(sub.id, order.id);
    redirect(order.approveUrl);
  }

  if (method === "cash") {
    await createPending({ userId: user.id, plan: "pro", method: "cash", amountCents: PRO_PRICE_CENTS });
    if (process.env.GMAIL_USER) {
      await sendEmail({
        to: process.env.GMAIL_USER,
        subject: `Cash payment requested: ${user.name}`,
        text: `${user.name} (${user.email}, ${user.phone}) wants to pay Pro in cash. Activate it in the super-admin once paid.`,
        html: emailHtml([`${user.name} (${user.email}, ${user.phone}) wants to pay Pro in cash.`, "Activate it in the super-admin once the payment is received."]),
      }).catch((err) => console.error("Cash notification failed", err));
    }
    redirect("/dashboard/billing?cash=1");
  }

  redirect("/dashboard/billing?error=method");
}
