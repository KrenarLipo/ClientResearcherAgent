import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { currentPlan, effectiveStatus, getSubscriptions, methodLabel, planLabel, PRO_PRICE_CENTS, usdCents } from "@/lib/billing";
import { plans, usd } from "@/content/plans";
import { stripeConfigured } from "@/lib/stripe";
import { paypalConfigured } from "@/lib/paypal";
import { payPro } from "./actions";

export const metadata: Metadata = { title: "Plan & billing" };

const notices: Record<string, string> = {
  paid: "Payment received. Your Pro month is active.",
  cash: "Cash payment requested. We'll contact you, and your Pro month starts as soon as we receive the payment.",
  cancelled: "Payment cancelled. Nothing was charged.",
  failed: "We couldn't confirm the payment. If you were charged, contact us and we'll fix it right away.",
  method: "That payment method isn't available yet.",
};

const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en-GB", { dateStyle: "medium" }) : "—");

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const notice = Object.keys(notices).find((k) => sp[k] !== undefined || sp.error === k);
  const subs = await getSubscriptions(user.id);
  const plan = currentPlan(subs);

  return (
    <div className="container-x py-12 md:py-16">
      <p className="eyebrow text-copper">Plan &amp; billing</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        {plan ? `${planLabel[plan.plan]} plan` : "No active plan"}
      </h1>
      {plan && <p className="mt-2 text-ink/70">Active until {fmt(plan.endsAt)}.</p>}
      {notice && <p className="mt-6 max-w-2xl border-l-2 border-copper bg-paper-deep px-5 py-4 text-ink/85">{notices[notice]}</p>}

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <section className="border border-ink bg-ink p-6 text-paper sm:p-8 lg:col-span-2">
          <h2 className="font-serif text-3xl">Pro · {usd(plans.pro.priceUsd)} / month</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-paper/75">
            Up to {plans.pro.leadsPerMonth} potential clients and {plans.pro.emailsPerMonth} personal emails per month. Paying
            again before your month ends adds another month after the current one.
          </p>
          <form action={payPro} className="mt-6 grid gap-3 sm:grid-cols-3">
            <button name="method" value="stripe" disabled={!stripeConfigured()} className="btn-primary disabled:opacity-50">
              Pay by card
            </button>
            <button name="method" value="paypal" disabled={!paypalConfigured()} className="btn-outline-light disabled:opacity-50">
              Pay with PayPal
            </button>
            <button name="method" value="cash" className="btn-outline-light">
              Pay in cash
            </button>
          </form>
          <p className="mt-4 text-xs text-paper/55">
            Card and PayPal payments activate Pro immediately ({usdCents(PRO_PRICE_CENTS)} for one month). Cash payments are
            activated by our team once received.
          </p>
        </section>

        <section className="border border-line bg-paper p-6 sm:p-8">
          <h2 className="font-serif text-3xl">VIP · Custom</h2>
          <p className="mt-3 leading-relaxed text-ink/70">
            Larger volumes or an agent built around your own process. Tell us what you need and we&apos;ll set up your plan.
          </p>
          <Link href="/contact" className="btn-outline-dark mt-6">
            Contact us
          </Link>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-3xl">History</h2>
        <div className="mt-6 overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-paper-deep text-xs uppercase tracking-wider text-ink/60">
              <tr>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">From</th>
                <th className="px-4 py-3">Until</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {subs.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-medium">{planLabel[s.plan]}</td>
                  <td className="px-4 py-3 capitalize">{effectiveStatus(s)}</td>
                  <td className="px-4 py-3">{methodLabel[s.paymentMethod]}</td>
                  <td className="px-4 py-3">{usdCents(s.amountCents)}</td>
                  <td className="px-4 py-3">{fmt(s.startsAt)}</td>
                  <td className="px-4 py-3">{fmt(s.endsAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
