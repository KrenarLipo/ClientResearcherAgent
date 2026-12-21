// Plans and payments. A user's plan is their best active subscription:
// vip > pro > free. Each paid period is one row in `subscriptions`.

import "server-only";
import { and, desc, eq, gt, inArray } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { plans } from "@/content/plans";

export type Plan = (typeof schema.planId.enumValues)[number];
export type Method = (typeof schema.paymentMethod.enumValues)[number];
export type Subscription = typeof schema.subscriptions.$inferSelect;

const { subscriptions } = schema;
const rank: Record<Plan, number> = { free: 1, pro: 2, vip: 3 };

export const PRO_PRICE_CENTS = Math.round(plans.pro.priceUsd * 100);

export function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d;
}

/** Active and not yet ended. Rows past their end date count as expired. */
export function isLive(s: Pick<Subscription, "status" | "endsAt">, now = new Date()) {
  return s.status === "active" && !!s.endsAt && s.endsAt > now;
}

/** What the admin list shows: expired is computed from the end date. */
export function effectiveStatus(s: Pick<Subscription, "status" | "endsAt">, now = new Date()) {
  if (s.status === "active" && s.endsAt && s.endsAt <= now) return "expired" as const;
  return s.status;
}

/** The free first month, created once when an account is made. */
export async function startFreePlan(userId: string) {
  const db = getDb();
  const existing = await db.select({ id: subscriptions.id }).from(subscriptions).where(eq(subscriptions.userId, userId)).limit(1);
  if (existing.length) return;
  const now = new Date();
  await db.insert(subscriptions).values({
    userId,
    plan: "free",
    status: "active",
    paymentMethod: "none",
    amountCents: 0,
    startsAt: now,
    endsAt: addMonths(now, plans.free.months),
    activatedBy: "signup",
  });
}

export async function getSubscriptions(userId: string) {
  return getDb().select().from(subscriptions).where(eq(subscriptions.userId, userId)).orderBy(desc(subscriptions.createdAt));
}

/** The user's current plan (best live subscription), or null if nothing is running. */
export function currentPlan(subs: Subscription[], now = new Date()) {
  const live = subs.filter((s) => isLive(s, now));
  if (!live.length) return null;
  return live.sort((a, b) => rank[b.plan] - rank[a.plan] || +b.endsAt! - +a.endsAt!)[0];
}

/** Create a period waiting for payment. */
export async function createPending(input: { userId: string; plan: Plan; method: Method; amountCents: number; notes?: string }) {
  const [row] = await getDb()
    .insert(subscriptions)
    .values({ ...input, status: "pending", paymentMethod: input.method })
    .returning();
  return row;
}

export async function setProviderRef(id: string, providerRef: string) {
  await getDb().update(subscriptions).set({ providerRef }).where(eq(subscriptions.id, id));
}

/**
 * Activate a pending period. Safe to call twice (only pending rows change).
 * A renewal starts when the user's current period of the same or a higher
 * plan ends, so paying early never loses days.
 */
export async function activateSubscription(id: string, activatedBy: string, months = 1) {
  const db = getDb();
  const [sub] = await db.select().from(subscriptions).where(eq(subscriptions.id, id));
  if (!sub || sub.status !== "pending") return sub;

  const now = new Date();
  const higherOrSame = (Object.keys(rank) as Plan[]).filter((p) => rank[p] >= rank[sub.plan]);
  const [running] = await db
    .select({ endsAt: subscriptions.endsAt })
    .from(subscriptions)
    .where(
      and(
        eq(subscriptions.userId, sub.userId),
        eq(subscriptions.status, "active"),
        inArray(subscriptions.plan, higherOrSame),
        gt(subscriptions.endsAt, now),
      ),
    )
    .orderBy(desc(subscriptions.endsAt))
    .limit(1);
  const startsAt = running?.endsAt && running.endsAt > now ? running.endsAt : now;

  const [updated] = await db
    .update(subscriptions)
    .set({ status: "active", startsAt, endsAt: addMonths(startsAt, months), activatedBy })
    .where(and(eq(subscriptions.id, id), eq(subscriptions.status, "pending")))
    .returning();
  return updated ?? sub;
}

export const planLabel: Record<Plan, string> = { free: "Free", pro: "Pro", vip: "VIP (custom)" };
export const methodLabel: Record<Method, string> = { none: "—", stripe: "Card (Stripe)", paypal: "PayPal", cash: "Cash" };

export const usdCents = (c: number) => `$${(c / 100).toFixed(c % 100 ? 2 : 0)}`;
export const daysLeft = (endsAt: Date | null, now = new Date()) =>
  endsAt ? Math.ceil((+endsAt - +now) / 86_400_000) : null;
