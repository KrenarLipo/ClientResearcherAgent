import type { Metadata } from "next";
import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { listUsersWithPlans, type AdminRow } from "@/lib/admin";
import { planLabel } from "@/lib/billing";

export const metadata: Metadata = { title: "Control room" };

const fmt = (d: Date | null | undefined) => (d ? d.toLocaleDateString("en-GB", { dateStyle: "medium" }) : "—");

function PeopleList({ rows, empty, note }: { rows: AdminRow[]; empty: string; note: (r: AdminRow) => React.ReactNode }) {
  if (rows.length === 0) return <p className="py-6 text-sm text-ink/50">{empty}</p>;
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => (
        <li key={r.user.id}>
          <Link
            href={`/admin/users/${r.user.id}`}
            className="flex items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-copper"
          >
            <span className="min-w-0">
              <span className="block truncate font-semibold">{r.user.name}</span>
              <span className="block truncate text-ink/55">{r.user.email}</span>
            </span>
            <span className="shrink-0 text-right text-xs text-ink/70">{note(r)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function Page() {
  const [rows, [{ value: newMessages }]] = await Promise.all([
    listUsersWithPlans(),
    getDb().select({ value: count() }).from(schema.contactMessages).where(eq(schema.contactMessages.status, "new")),
  ]);

  const cash = rows.filter((r) => r.pendingCash > 0);
  const expiring = rows
    .filter((r) => r.plan && r.daysLeft !== null && r.daysLeft <= 7)
    .sort((a, b) => (a.daysLeft ?? 0) - (b.daysLeft ?? 0));
  const unconfirmed = rows.filter((r) => !r.user.emailVerified);
  const recent = rows.slice(0, 6);

  const stats = [
    { label: "Users", value: rows.length, href: "/admin/users" },
    { label: "Pro", value: rows.filter((r) => r.plan?.plan === "pro").length, href: "/admin/users?show=pro" },
    { label: "VIP", value: rows.filter((r) => r.plan?.plan === "vip").length, href: "/admin/users?show=vip" },
    { label: "Free", value: rows.filter((r) => r.plan?.plan === "free").length, href: "/admin/users" },
    { label: "Cash to activate", value: cash.length, href: "/admin/users?show=pending", alert: cash.length > 0 },
    { label: "Expiring in 7 days", value: expiring.length, href: "/admin/users?show=expiring", alert: expiring.length > 0 },
  ];

  return (
    <>
      <p className="eyebrow text-copper">Control room</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Today at Alice Blade</h1>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`flex flex-col justify-between gap-3 border p-4 transition-colors hover:border-ink ${s.alert ? "border-copper bg-copper/5" : "border-line bg-paper"}`}
          >
            <p className={`text-xs font-semibold uppercase tracking-wider ${s.alert ? "text-copper" : "text-stone"}`}>{s.label}</p>
            <p className="font-serif text-4xl leading-none">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="border border-line bg-paper p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl">Cash to activate</h2>
            <Link href="/admin/users?show=pending" className="text-sm text-ink/60 hover:text-ink">
              See all
            </Link>
          </div>
          <PeopleList rows={cash} empty="No cash payments waiting." note={(r) => `${r.pendingCash} request${r.pendingCash > 1 ? "s" : ""}`} />
        </section>

        <section className="border border-line bg-paper p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl">Plans ending soon</h2>
            <Link href="/admin/users?show=expiring" className="text-sm text-ink/60 hover:text-ink">
              See all
            </Link>
          </div>
          <PeopleList
            rows={expiring}
            empty="No plans end in the next 7 days."
            note={(r) => (
              <>
                {planLabel[r.plan!.plan]} · <span className="font-semibold text-copper">{r.daysLeft} days</span>
                <br />
                {r.plan?.reminderSentAt ? `reminded ${fmt(r.plan.reminderSentAt)}` : "no reminder yet"}
              </>
            )}
          />
        </section>

        <section className="border border-line bg-paper p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl">Newest sign-ups</h2>
            <Link href="/admin/users" className="text-sm text-ink/60 hover:text-ink">
              All users
            </Link>
          </div>
          <PeopleList
            rows={recent}
            empty="Nobody has signed up yet."
            note={(r) => (
              <>
                {fmt(r.user.createdAt)}
                {!r.user.emailVerified && <span className="block text-copper">not confirmed</span>}
              </>
            )}
          />
        </section>

        <section className="border border-ink bg-ink p-6 text-paper">
          <h2 className="font-serif text-2xl">Also waiting</h2>
          <ul className="mt-4 divide-y divide-paper/10 text-sm">
            <li>
              <Link href="/admin/potential-clients" className="flex justify-between gap-4 py-3 hover:text-copper-light">
                <span>New potential clients</span>
                <span className="font-serif text-2xl leading-none">{newMessages}</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/users?show=unconfirmed" className="flex justify-between gap-4 py-3 hover:text-copper-light">
                <span>Sign-ups that haven&apos;t confirmed their email</span>
                <span className="font-serif text-2xl leading-none">{unconfirmed.length}</span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
