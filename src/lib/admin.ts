// Queries for the super-admin pages.

import "server-only";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { currentPlan, daysLeft, type Subscription } from "@/lib/billing";

export type AdminRow = {
  user: typeof schema.users.$inferSelect;
  plan: Subscription | null;
  latest: Subscription | null;
  pendingCash: number;
  daysLeft: number | null;
};

/** Every user with their current plan, most recent period and open cash requests. */
export async function listUsersWithPlans(): Promise<AdminRow[]> {
  const db = getDb();
  const [users, subs] = await Promise.all([
    db.select().from(schema.users).orderBy(desc(schema.users.createdAt)),
    db.select().from(schema.subscriptions).orderBy(desc(schema.subscriptions.createdAt)),
  ]);
  const byUser = new Map<string, Subscription[]>();
  for (const s of subs) byUser.set(s.userId, [...(byUser.get(s.userId) ?? []), s]);
  return users.map((user) => {
    const list = byUser.get(user.id) ?? [];
    const plan = currentPlan(list);
    const latest = list.filter((s) => s.status !== "pending").sort((a, b) => +(b.endsAt ?? 0) - +(a.endsAt ?? 0))[0] ?? null;
    return {
      user,
      plan,
      latest,
      pendingCash: list.filter((s) => s.status === "pending" && s.paymentMethod === "cash").length,
      daysLeft: daysLeft((plan ?? latest)?.endsAt ?? null),
    };
  });
}
