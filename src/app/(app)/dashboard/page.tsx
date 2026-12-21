import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { currentPlan, daysLeft, getSubscriptions, planLabel } from "@/lib/billing";

export const metadata: Metadata = { title: "Dashboard" };

const fmt = (d: Date) => d.toLocaleDateString("en-GB", { dateStyle: "long" });

export default async function Page() {
  const user = await requireUser();
  if (user.role === "super_admin") redirect("/admin");

  const subs = await getSubscriptions(user.id);
  const plan = currentPlan(subs);
  const left = plan ? daysLeft(plan.endsAt) : null;
  const total = plan?.startsAt && plan.endsAt ? Math.max(1, Math.round((+plan.endsAt - +plan.startsAt) / 86_400_000)) : null;
  const used = total !== null && left !== null ? Math.min(100, Math.max(0, Math.round(((total - left) / total) * 100))) : 0;
  const pendingCash = subs.some((s) => s.status === "pending" && s.paymentMethod === "cash");
  const endingSoon = left !== null && left <= 7;

  return (
    <>
      <p className="eyebrow text-copper">Overview</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Welcome, {user.name.split(" ")[0]}</h1>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <section className="border border-line bg-paper p-6 sm:p-8">
          <h2 className="eyebrow text-stone">Your plan</h2>
          {plan ? (
            <>
              <p className="mt-3 font-serif text-4xl">{planLabel[plan.plan]}</p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className={`font-serif text-5xl leading-none ${endingSoon ? "text-copper" : ""}`}>{left}</span>
                <span className="text-sm text-ink/70">day{left === 1 ? "" : "s"} left · until {fmt(plan.endsAt!)}</span>
              </p>
              <div className="mt-4 h-1.5 bg-paper-deep" aria-hidden="true">
                <div className={`h-full ${endingSoon ? "bg-copper" : "bg-ink"}`} style={{ width: `${used}%` }} />
              </div>
              {endingSoon && (
                <p className="mt-4 text-sm text-copper">Your plan ends soon. Renew it to keep using the agent without a break.</p>
              )}
            </>
          ) : (
            <>
              <p className="mt-3 font-serif text-4xl">No active plan</p>
              <p className="mt-2 text-sm text-ink/70">Your free month has ended. Choose Pro to keep using the agent.</p>
            </>
          )}
          {pendingCash && (
            <p className="mt-5 border-l-2 border-copper bg-paper-deep px-4 py-3 text-sm text-ink/80">
              Cash payment requested. Your plan is activated as soon as we receive it.
            </p>
          )}
          <Link href="/dashboard/billing" className={plan && !endingSoon ? "link-arrow mt-6" : "btn-primary mt-6"}>
            {plan && !endingSoon ? (
              <>
                Plan &amp; billing <span aria-hidden="true">→</span>
              </>
            ) : (
              "Renew or upgrade"
            )}
          </Link>
        </section>

        <section className="border border-ink bg-ink p-6 text-paper sm:p-8">
          <h2 className="eyebrow text-copper-light">Client Researcher Agent</h2>
          <p className="mt-3 font-serif text-3xl">Coming to your dashboard soon</p>
          <p className="mt-3 max-w-xl leading-relaxed text-paper/70">
            This is where you will describe your ideal customer and get researched leads with drafted messages. We&apos;ll email
            you as soon as it&apos;s ready.
          </p>
        </section>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { href: "/dashboard/profile", title: "Profile", text: "Your name, phone and business details." },
          { href: "/dashboard/billing", title: "Plan & billing", text: "Upgrade, renew and see your payments." },
          { href: "/dashboard/password", title: "Password", text: "Change your password or get a reset link." },
        ].map((c) => (
          <Link key={c.href} href={c.href} className="group border border-line bg-paper p-5 transition-colors hover:border-ink">
            <p className="font-serif text-2xl">
              {c.title} <span className="text-copper transition-transform group-hover:translate-x-1">→</span>
            </p>
            <p className="mt-1 text-sm text-ink/65">{c.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
