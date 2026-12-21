import type { Metadata } from "next";
import Link from "next/link";
import { listUsersWithPlans, type AdminRow } from "@/lib/admin";
import { methodLabel, planLabel } from "@/lib/billing";
import { sendReminder } from "./actions";

export const metadata: Metadata = { title: "Super-admin" };

const filters = {
  all: { label: "All users", test: () => true },
  expiring: { label: "Expiring in 7 days", test: (r: AdminRow) => !!r.plan && r.daysLeft !== null && r.daysLeft <= 7 },
  pending: { label: "Cash to activate", test: (r: AdminRow) => r.pendingCash > 0 },
  expired: { label: "No active plan", test: (r: AdminRow) => !r.plan },
  pro: { label: "Pro", test: (r: AdminRow) => r.plan?.plan === "pro" },
  vip: { label: "VIP", test: (r: AdminRow) => r.plan?.plan === "vip" },
} as const;
type FilterKey = keyof typeof filters;

const fmt = (d: Date | null | undefined) => (d ? d.toLocaleDateString("en-GB", { dateStyle: "medium" }) : "—");

export default async function Page({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const { show } = await searchParams;
  const key: FilterKey = show && show in filters ? (show as FilterKey) : "all";
  const rows = await listUsersWithPlans();
  const visible = rows.filter(filters[key].test);
  const count = (k: FilterKey) => rows.filter(filters[k].test).length;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(["all", "pro", "vip", "expiring"] as const).map((k) => (
          <div key={k} className="border border-line bg-paper p-5">
            <p className="eyebrow text-stone">{filters[k].label}</p>
            <p className="mt-2 font-serif text-4xl">{count(k)}</p>
          </div>
        ))}
      </div>

      <nav aria-label="Filter users" className="mt-8 flex flex-wrap gap-2">
        {(Object.keys(filters) as FilterKey[]).map((k) => (
          <Link
            key={k}
            href={k === "all" ? "/admin" : `/admin?show=${k}`}
            className={`border px-3 py-1.5 text-sm ${k === key ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}
          >
            {filters[k].label} ({count(k)})
          </Link>
        ))}
      </nav>

      <div className="mt-6 overflow-x-auto border border-line">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead className="bg-paper-deep text-xs uppercase tracking-wider text-ink/60">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Business</th>
              <th className="px-4 py-3">Plan</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Ends</th>
              <th className="px-4 py-3">Reminder</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.map(({ user, plan, latest, pendingCash, daysLeft }) => {
              const shown = plan ?? latest;
              const soon = !!plan && daysLeft !== null && daysLeft <= 7;
              return (
                <tr key={user.id} className={soon ? "bg-copper/5" : undefined}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/users/${user.id}`} className="font-semibold hover:text-copper">
                      {user.name}
                    </Link>
                    <div className="text-ink/60">{user.email}</div>
                    <div className="text-ink/60">{user.phone}</div>
                    {!user.emailVerified && <div className="text-xs text-copper">Email not confirmed</div>}
                  </td>
                  <td className="px-4 py-3">
                    <div>{user.businessName ?? "—"}</div>
                    <div className="text-ink/60">{user.businessCode}</div>
                  </td>
                  <td className="px-4 py-3">
                    {plan ? planLabel[plan.plan] : <span className="text-ink/50">None</span>}
                    {pendingCash > 0 && <div className="text-xs font-semibold text-copper">Cash to activate</div>}
                  </td>
                  <td className="px-4 py-3">{shown ? methodLabel[shown.paymentMethod] : "—"}</td>
                  <td className="px-4 py-3">
                    {fmt(shown?.endsAt)}
                    {daysLeft !== null && (
                      <div className={soon || daysLeft < 0 ? "text-xs font-semibold text-copper" : "text-xs text-ink/50"}>
                        {daysLeft >= 0 ? `${daysLeft} days left` : `ended ${-daysLeft} days ago`}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink/60">{fmt(shown?.reminderSentAt)}</td>
                  <td className="px-4 py-3 text-right">
                    {shown?.endsAt && (
                      <form action={sendReminder}>
                        <input type="hidden" name="subscriptionId" value={shown.id} />
                        <button className="border border-ink/25 px-3 py-1.5 text-xs font-semibold hover:border-ink">
                          Send reminder
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-ink/50">
                  No users here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
