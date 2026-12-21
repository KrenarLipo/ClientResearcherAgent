import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { currentPlan, effectiveStatus, getSubscriptions, methodLabel, planLabel, usdCents } from "@/lib/billing";
import { activatePending, cancelSubscription, grantPlan, sendReminder } from "../../actions";
import { inputClass } from "@/components/app/Form";
import { requireAdmin } from "@/lib/auth";
import { AccountActions } from "./AccountActions";

export const metadata: Metadata = { title: "User" };

const fmt = (d: Date | null | undefined) => (d ? d.toLocaleDateString("en-GB", { dateStyle: "medium" }) : "—");

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const [user] = await getDb().select().from(schema.users).where(eq(schema.users.id, id));
  if (!user) notFound();
  const subs = await getSubscriptions(user.id);
  const plan = currentPlan(subs);

  const details: [string, string | null][] = [
    ["Email", `${user.email}${user.emailVerified ? "" : " (not confirmed)"}`],
    ["Phone", user.phone],
    ["Business code", user.businessCode],
    ["Business name", user.businessName],
    ["Business address", user.businessAddress],
    ["Gender", user.gender],
    ["Personal address", user.personalAddress],
    ["Registered", fmt(user.createdAt)],
    ["Role", user.role === "super_admin" ? "Super-admin" : "User"],
  ];

  return (
    <>
      <Link href="/admin/users" className="text-sm text-ink/60 hover:text-ink">
        ← All users
      </Link>
      <h1 className="mt-4 font-serif text-4xl">{user.name}</h1>
      <p className="mt-2 text-ink/70">
        {plan ? `${planLabel[plan.plan]} until ${fmt(plan.endsAt)}` : "No active plan"}
      </p>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section className="border border-line bg-paper p-6">
          <h2 className="eyebrow text-stone">Details</h2>
          <dl className="mt-4 divide-y divide-line text-sm">
            {details.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 py-2.5">
                <dt className="text-ink/60">{k}</dt>
                <dd className="break-words">{v || "—"}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border border-line bg-paper p-6">
          <h2 className="eyebrow text-stone">Account</h2>
          <div className="mt-4">
            <AccountActions
              userId={user.id}
              email={user.email}
              verified={user.emailVerified}
              canDelete={user.id !== admin.id && user.role !== "super_admin"}
            />
          </div>
        </section>

        <section className="border border-line bg-paper p-6 xl:col-span-2">
          <h2 className="eyebrow text-stone">Give or extend a plan</h2>
          <p className="mt-2 text-sm text-ink/60">
            For VIP/custom deals, cash paid in advance or a goodwill extension. It starts when the current period of the same plan
            ends.
          </p>
          <form action={grantPlan} className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <input type="hidden" name="userId" value={user.id} />
            <label className="text-sm">
              Plan
              <select name="plan" defaultValue="vip" className={inputClass}>
                <option value="pro">Pro</option>
                <option value="vip">VIP (custom)</option>
                <option value="free">Free</option>
              </select>
            </label>
            <label className="text-sm">
              Payment method
              <select name="method" defaultValue="cash" className={inputClass}>
                <option value="cash">Cash</option>
                <option value="stripe">Card (Stripe)</option>
                <option value="paypal">PayPal</option>
                <option value="none">None (free)</option>
              </select>
            </label>
            <label className="text-sm">
              Months
              <input name="months" type="number" min={1} max={36} defaultValue={1} className={inputClass} />
            </label>
            <label className="text-sm">
              Amount paid (USD)
              <input name="amountUsd" type="number" min={0} step="0.01" defaultValue={0} className={inputClass} />
            </label>
            <label className="text-sm sm:col-span-2 xl:col-span-3">
              Notes
              <input name="notes" maxLength={500} placeholder="e.g. custom plan: 500 leads/month" className={inputClass} />
            </label>
            <button className="btn-primary self-end sm:col-span-2 xl:col-span-1">Activate plan</button>
          </form>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Plans &amp; payments</h2>
        <div className="mt-5 overflow-x-auto border border-line">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-paper-deep text-xs uppercase tracking-wider text-ink/60">
              <tr>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">From → until</th>
                <th className="px-4 py-3">Reminder sent</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {subs.map((s) => {
                const status = effectiveStatus(s);
                return (
                  <tr key={s.id}>
                    <td className="px-4 py-3 font-medium">
                      {planLabel[s.plan]}
                      {s.notes && <div className="text-xs font-normal text-ink/60">{s.notes}</div>}
                    </td>
                    <td className="px-4 py-3 capitalize">{status}</td>
                    <td className="px-4 py-3">{methodLabel[s.paymentMethod]}</td>
                    <td className="px-4 py-3">{usdCents(s.amountCents)}</td>
                    <td className="px-4 py-3">
                      {fmt(s.startsAt)} → {fmt(s.endsAt)}
                    </td>
                    <td className="px-4 py-3">{fmt(s.reminderSentAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {s.status === "pending" && (
                          <form action={activatePending} className="flex gap-2">
                            <input type="hidden" name="subscriptionId" value={s.id} />
                            <input type="hidden" name="months" value="1" />
                            <button className="bg-copper px-3 py-1.5 text-xs font-semibold text-paper hover:bg-copper-light">
                              Mark paid &amp; activate
                            </button>
                          </form>
                        )}
                        {s.endsAt && status === "active" && (
                          <form action={sendReminder}>
                            <input type="hidden" name="subscriptionId" value={s.id} />
                            <button className="border border-ink/25 px-3 py-1.5 text-xs font-semibold hover:border-ink">
                              Send reminder
                            </button>
                          </form>
                        )}
                        {(s.status === "pending" || status === "active") && (
                          <form action={cancelSubscription}>
                            <input type="hidden" name="subscriptionId" value={s.id} />
                            <button className="px-3 py-1.5 text-xs text-ink/60 underline hover:text-ink">Cancel</button>
                          </form>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
