"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { activateSubscription, daysLeft, planLabel, type Method, type Plan } from "@/lib/billing";
import { emailHtml, sendEmail } from "@/lib/email";
import { site } from "@/content/site";

const { subscriptions, users } = schema;
const plansList = schema.planId.enumValues;
const methods = schema.paymentMethod.enumValues;

/** Activate a pending period (e.g. after receiving a cash payment). */
export async function activatePending(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("subscriptionId"));
  const months = Math.min(Math.max(Number(formData.get("months") ?? 1) || 1, 1), 24);
  const sub = await activateSubscription(id, admin.id, months);
  if (sub) revalidatePath(`/admin/users/${sub.userId}`);
  revalidatePath("/admin");
}

/** Give a user a plan directly: VIP/custom deals, cash paid in advance, or a goodwill extension. */
export async function grantPlan(formData: FormData) {
  const admin = await requireAdmin();
  const userId = String(formData.get("userId"));
  const plan = String(formData.get("plan")) as Plan;
  const method = String(formData.get("method")) as Method;
  if (!plansList.includes(plan) || !methods.includes(method)) throw new Error("Invalid plan or payment method.");
  const months = Math.min(Math.max(Number(formData.get("months")) || 1, 1), 36);
  const amountCents = Math.max(0, Math.round(Number(formData.get("amountUsd") || 0) * 100));
  const notes = String(formData.get("notes") ?? "").slice(0, 500) || null;

  const [row] = await getDb()
    .insert(subscriptions)
    .values({ userId, plan, status: "pending", paymentMethod: method, amountCents, notes })
    .returning();
  await activateSubscription(row.id, admin.id, months);
  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin");
}

export async function cancelSubscription(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("subscriptionId"));
  const [sub] = await getDb().update(subscriptions).set({ status: "cancelled" }).where(eq(subscriptions.id, id)).returning();
  if (sub) revalidatePath(`/admin/users/${sub.userId}`);
  revalidatePath("/admin");
}

/** Email the user that their plan ends soon, and remember when we did. */
export async function sendReminder(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("subscriptionId"));
  const db = getDb();
  const [row] = await db
    .select({ sub: subscriptions, user: users })
    .from(subscriptions)
    .innerJoin(users, eq(users.id, subscriptions.userId))
    .where(eq(subscriptions.id, id));
  const endsAt = row?.sub.endsAt;
  if (!row || !endsAt) return;

  const { sub, user } = row;
  const left = daysLeft(endsAt) ?? 0;
  const date = endsAt.toLocaleDateString("en-GB", { dateStyle: "long" });
  const when = left > 0 ? `ends on ${date} (in ${left} day${left === 1 ? "" : "s"})` : `ended on ${date}`;
  const url = `${site.url}/dashboard/billing`;
  await sendEmail({
    to: user.email,
    subject: `Your ${planLabel[sub.plan]} plan ${left > 0 ? "ends soon" : "has ended"}`,
    text: `Hi ${user.name},\n\nYour ${planLabel[sub.plan]} plan for the Client Researcher Agent ${when}.\nRenew it here to keep finding new clients: ${url}\n\nQuestions? Just reply to this email.\n\n${site.name}`,
    html: emailHtml(
      [
        `Hi ${user.name},`,
        `Your ${planLabel[sub.plan]} plan for the Client Researcher Agent ${when}.`,
        "Renew it to keep finding new clients. Questions? Just reply to this email.",
      ],
      { label: "Renew my plan", url },
    ),
  });
  await db.update(subscriptions).set({ reminderSentAt: new Date() }).where(eq(subscriptions.id, id));
  revalidatePath(`/admin/users/${sub.userId}`);
  revalidatePath("/admin");
}


export type ActionState = { ok?: string; error?: string } | null;

async function findUser(formData: FormData) {
  const id = String(formData.get("userId"));
  const [user] = await getDb().select().from(users).where(eq(users.id, id));
  return user;
}

/** Email the user a link to set a new password. The admin never sees or sets the password. */
export async function sendUserPasswordReset(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const user = await findUser(formData);
  if (!user) return { error: "User not found." };
  try {
    await getAuth().api.requestPasswordReset({ body: { email: user.email, redirectTo: "/reset-password" } });
    return { ok: `Password reset link sent to ${user.email}.` };
  } catch {
    return { error: "Couldn't send the email. Check the Gmail settings and try again." };
  }
}

/** Send the confirmation link again to someone who hasn't confirmed their email. */
export async function resendUserConfirmation(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const user = await findUser(formData);
  if (!user) return { error: "User not found." };
  if (user.emailVerified) return { ok: "This email is already confirmed." };
  try {
    await getAuth().api.sendVerificationEmail({ body: { email: user.email, callbackURL: "/dashboard" } });
    return { ok: `Confirmation link sent to ${user.email}.` };
  } catch {
    return { error: "Couldn't send the email. Check the Gmail settings and try again." };
  }
}

/**
 * Delete an account for good: the user, their logins, sessions and all plan
 * periods (the database removes those with the user). Super-admins can't be deleted here.
 */
export async function deleteUser(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const user = await findUser(formData);
  if (!user) return { error: "User not found." };
  if (user.id === admin.id || user.role === "super_admin") return { error: "Super-admin accounts can't be deleted here." };
  if (String(formData.get("confirm") ?? "").trim().toLowerCase() !== user.email.toLowerCase()) {
    return { error: "Type the user's email exactly to confirm." };
  }
  await getDb().delete(users).where(eq(users.id, user.id));
  revalidatePath("/admin", "layout");
  redirect(`/admin/users?deleted=${encodeURIComponent(user.email)}`);
}
