// Accounts: email + password with email confirmation (Better Auth).
// The route handler is at /api/auth/[...all]. Server code reads the session
// with getSession(); pages that need a login use requireUser()/requireAdmin().

import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { emailHtml, sendEmail } from "@/lib/email";
import { startFreePlan } from "@/lib/billing";

// Tells the site inbox (GMAIL_USER, the super-admin) about each new sign-up.
// The confirmation link itself only goes to the person who registered.
async function notifyAdminOfSignup(user: { id: string; name: string; email: string } & Record<string, unknown>) {
  const admin = process.env.GMAIL_USER;
  if (!admin || user.email.toLowerCase() === admin.toLowerCase()) return;
  const field = (v: unknown) => (typeof v === "string" && v.trim() ? v : "—");
  const lines = [
    `New sign-up: ${user.name} (${user.email}).`,
    `A confirmation link has been sent to ${user.email}. Their free month is active once they confirm.`,
    `Business: ${field(user.businessName)} · code ${field(user.businessCode)}`,
    `Phone: ${field(user.phone)} · Address: ${field(user.businessAddress)}`,
  ];
  try {
    await sendEmail({
      to: admin,
      subject: `New sign-up: ${user.name}`,
      text: lines.join("\n\n"),
      html: emailHtml(lines, { label: "Open in super-admin", url: `${baseURL()}/admin/users/${user.id}` }),
    });
  } catch (err) {
    console.error("Sign-up notification failed:", err); // never block the sign-up itself
  }
}

function baseURL() {
  if (process.env.BETTER_AUTH_URL) return process.env.BETTER_AUTH_URL;
  if (process.env.VERCEL_ENV === "production") return "https://aliceblade.com";
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

function createAuth() {
  return betterAuth({
    baseURL: baseURL(),
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: ["https://aliceblade.com", "https://www.aliceblade.com", baseURL()],
    database: drizzleAdapter(getDb(), { provider: "pg", schema, usePlural: true }),
    user: {
      additionalFields: {
        // Required sign-up fields
        phone: { type: "string", required: true },
        businessAddress: { type: "string", required: true },
        businessCode: { type: "string", required: true },
        // Optional
        businessName: { type: "string", required: false },
        gender: { type: "string", required: false },
        personalAddress: { type: "string", required: false },
        // Set by us only, never from the form
        role: { type: "string", required: false, defaultValue: "user", input: false },
      },
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 8,
      sendResetPassword: async ({ user, url }) => {
        await sendEmail({
          to: user.email,
          subject: "Reset your Alice Blade password",
          text: `Hi ${user.name},\n\nOpen this link to choose a new password (valid for one hour):\n${url}\n\nIf you didn't ask for this, you can ignore this email.`,
          html: emailHtml(
            [`Hi ${user.name},`, "Use the button below to choose a new password. The link is valid for one hour.", "If you didn't ask for this, you can ignore this email."],
            { label: "Choose a new password", url },
          ),
        });
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true, // logging in before confirming sends a fresh link
      autoSignInAfterVerification: true,
      expiresIn: 60 * 60 * 24,
      sendVerificationEmail: async ({ user, url }) => {
        await sendEmail({
          to: user.email,
          subject: "Confirm your Alice Blade account",
          text: `Hi ${user.name},\n\nConfirm your email to activate your free month of the Client Researcher Agent:\n${url}\n\nThe link is valid for 24 hours.`,
          html: emailHtml(
            [`Hi ${user.name},`, "Confirm your email to activate your free month of the Client Researcher Agent. The link is valid for 24 hours."],
            { label: "Confirm my email", url },
          ),
        });
      },
    },
    databaseHooks: {
      user: {
        create: {
          // Every new account starts with the free first-month plan.
          after: async (user) => {
            await startFreePlan(user.id);
            await notifyAdminOfSignup(user);
          },
        },
      },
    },
    plugins: [nextCookies()],
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

/** Created on first use, so pages that don't need it build without env vars. */
export function getAuth() {
  instance ??= createAuth();
  return instance;
}

export type SessionUser = typeof schema.users.$inferSelect;

export async function getSession() {
  return getAuth().api.getSession({ headers: await headers() });
}

/**
 * For pages and actions that need a logged-in user with a confirmed email.
 * Not logged in → /login. Email not confirmed yet → /check-email (with a resend button).
 */
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  const user = session.user as unknown as SessionUser;
  if (!user.emailVerified) redirect(`/check-email?email=${encodeURIComponent(user.email)}`);
  return user;
}

/** For super-admin pages and actions. Everyone else gets a 404-like redirect. */
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "super_admin") redirect("/dashboard");
  return user;
}
