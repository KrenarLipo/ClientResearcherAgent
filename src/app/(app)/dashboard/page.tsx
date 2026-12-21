import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { currentPlan, daysLeft, getSubscriptions, planLabel } from "@/lib/billing";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Page() {
  const user = await requireUser();
  const subs = await getSubscriptions(user.id);
  const plan = currentPlan(subs);
  const left = plan ? daysLeft(plan.endsAt) : null;
  const pending = subs.filter((s) => s.status === "pending" && s.paymentMethod === "cash");

  return (
    <div className="container-x py-12 md:py-16">
      <p className="eyebrow text-copper">Dashboard</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Welcome, {user.name.split(" ")[0]}</h1>

      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_2fr]">
        <section className="border border-line bg-paper p-6 sm:p-8">
          <h2 className="eyebrow text-stone">Your plan</h2>
          {plan ? (
            <>
              <p className="mt-3 font-serif text-3xl">{planLabel[plan.plan]}</p>
              <p className="mt-2 text-sm text-ink/70">
                Until {plan.endsAt!.toLocaleDateString("en-GB", { dateStyle: "long" })}
                {left !== null && ` · ${left} day${left === 1 ? "" : "s"} left`}
              </p>
            </>
          ) : (
            <>
              <p className="mt-3 font-serif text-3xl">No active plan</p>
              <p className="mt-2 text-sm text-ink/70">Your free month has ended. Choose Pro to keep using the agent.</p>
            </>
          )}
          {pending.length > 0 && (
            <p className="mt-4 border-l-2 border-copper bg-paper-deep px-4 py-3 text-sm text-ink/80">
              Cash payment requested. Your plan is activated as soon as we receive it.
            </p>
          )}
          <Link href="/dashboard/billing" className="link-arrow mt-6">
            Plan &amp; billing <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="border border-line bg-ink p-6 text-paper sm:p-8">
          <h2 className="eyebrow text-copper-light">Client Researcher Agent</h2>
          <p className="mt-3 font-serif text-3xl">Coming to your dashboard soon</p>
          <p className="mt-3 max-w-xl leading-relaxed text-paper/70">
            This is where you will describe your ideal customer and get researched leads with drafted messages. We&apos;ll email
            you as soon as it&apos;s ready.
          </p>
        </section>
      </div>
    </div>
  );
}
