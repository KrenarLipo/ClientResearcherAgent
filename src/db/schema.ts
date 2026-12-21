// Database schema (Postgres on Neon, via Drizzle ORM).
//
// After changing this file:
//   pnpm db:generate   -> writes a new SQL migration into /drizzle
//   pnpm db:migrate    -> applies pending migrations to the database
//
// Users, login and payments are added once the open decisions are made
// (pricing model, and whether an account is needed to use a tool).
// Until then, `userId` columns are plain text with no foreign key.

import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
};

// ───────────────────────── Tools for sale ─────────────────────────

export const toolStatus = pgEnum("tool_status", ["draft", "coming_soon", "live", "retired"]);

/** Catalogue of AI tools sold on the site. Client Researcher is the first. */
export const tools = pgTable("tools", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline"),
  description: text("description"),
  status: toolStatus("status").default("draft").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  ...timestamps,
});

export const runStatus = pgEnum("run_status", ["queued", "running", "succeeded", "failed"]);

/** One use of a tool by a visitor or customer. */
export const toolRuns = pgTable(
  "tool_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    toolId: uuid("tool_id")
      .notNull()
      .references(() => tools.id, { onDelete: "restrict" }),
    userId: text("user_id"), // linked to users once login exists
    status: runStatus("status").default("queued").notNull(),
    /** What the user asked for, e.g. { businessType, location, count }. */
    input: jsonb("input").$type<Record<string, unknown>>().notNull(),
    error: text("error"),
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("tool_runs_tool_idx").on(t.toolId), index("tool_runs_user_idx").on(t.userId)],
);

// ─────────────────── Client Researcher results ───────────────────

/** A potential customer found by a Client Researcher run. */
export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    runId: uuid("run_id")
      .notNull()
      .references(() => toolRuns.id, { onDelete: "cascade" }),
    businessName: text("business_name").notNull(),
    businessType: text("business_type"),
    website: text("website"),
    email: text("email"),
    phone: text("phone"),
    location: text("location"),
    /** e.g. { instagram: "https://…", linkedin: "https://…" } */
    socials: jsonb("socials").$type<Record<string, string>>(),
    /** What the agent learned about the business. */
    summary: text("summary"),
    /** 0–100: how good a fit the lead is. */
    score: integer("score"),
    ...timestamps,
  },
  (t) => [index("leads_run_idx").on(t.runId)],
);

export const outreachChannel = pgEnum("outreach_channel", [
  "email",
  "linkedin",
  "instagram",
  "facebook",
  "whatsapp",
  "other",
]);
export const draftStatus = pgEnum("draft_status", ["draft", "approved", "sent"]);

/** A ready-to-send message prepared for a lead. */
export const outreachDrafts = pgTable(
  "outreach_drafts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    leadId: uuid("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    channel: outreachChannel("channel").default("email").notNull(),
    subject: text("subject"),
    body: text("body").notNull(),
    status: draftStatus("status").default("draft").notNull(),
    ...timestamps,
  },
  (t) => [index("outreach_drafts_lead_idx").on(t.leadId)],
);

// ───────────────────────────── Videos ─────────────────────────────

export const videoCategory = pgEnum("video_category", ["promo", "content"]);
export const videoStatus = pgEnum("video_status", ["draft", "scheduled", "published", "archived"]);

/**
 * Promo and content-creation videos (managed from the dashboard later).
 * The video FILE lives on video hosting (Vercel Blob or Mux); this table
 * only stores its details and URLs.
 */
export const videos = pgTable(
  "videos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description"),
    category: videoCategory("category").notNull(),
    /** Area of work: "content-creation" | "ai-agents" | "marketing" */
    pillar: text("pillar"),
    /** Set when the video promotes a specific tool. */
    toolId: uuid("tool_id").references(() => tools.id, { onDelete: "set null" }),
    /** Where it is published: youtube, tiktok, instagram, linkedin, website… */
    platform: text("platform"),
    videoUrl: text("video_url"),
    thumbnailUrl: text("thumbnail_url"),
    durationSeconds: integer("duration_seconds"),
    status: videoStatus("status").default("draft").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("videos_category_idx").on(t.category), index("videos_status_idx").on(t.status)],
);

// ──────────────────────── Contact messages ────────────────────────

export const messageStatus = pgEnum("message_status", ["new", "read", "replied", "archived"]);

/** Messages sent through the website contact form. */
export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  /** content | ai-agents | marketing | tool | other */
  topic: text("topic"),
  message: text("message").notNull(),
  status: messageStatus("status").default("new").notNull(),
  ...timestamps,
});

// ─────────────────────── Accounts (Better Auth) ───────────────────────
// Tables used by Better Auth (src/lib/auth.ts). The property names must stay
// as they are: Better Auth reads and writes them by these names.

export const userRole = ["user", "super_admin"] as const;

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  /** "user" or "super_admin". Never set from the sign-up form. */
  role: text("role").$type<(typeof userRole)[number]>().default("user").notNull(),
  // Required at sign-up
  phone: text("phone").notNull(),
  businessAddress: text("business_address").notNull(),
  /** Business registration code, e.g. the Albanian NIPT. */
  businessCode: text("business_code").notNull(),
  // Optional
  businessName: text("business_name"),
  gender: text("gender"),
  personalAddress: text("personal_address"),
  ...timestamps,
});

export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    ...timestamps,
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    /** Password hash (email + password accounts). */
    password: text("password"),
    ...timestamps,
  },
  (t) => [index("accounts_user_idx").on(t.userId)],
);

export const verifications = pgTable(
  "verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ...timestamps,
  },
  (t) => [index("verifications_identifier_idx").on(t.identifier)],
);

// ─────────────────────── Plans & payments ───────────────────────

/** free = first-month trial, pro = $30/month, vip = custom plan. Limits live in src/content/plans.ts. */
export const planId = pgEnum("plan_id", ["free", "pro", "vip"]);
/** pending = waiting for payment (e.g. cash), active = paid and running. */
export const subscriptionStatus = pgEnum("subscription_status", ["pending", "active", "expired", "cancelled"]);
export const paymentMethod = pgEnum("payment_method", ["none", "stripe", "paypal", "cash"]);

/**
 * One paid (or free) period of a plan. Renewing adds a new row, so this is
 * also the payment history. Stripe and PayPal rows are activated
 * automatically after payment; cash rows are activated by a super-admin.
 */
export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    plan: planId("plan").notNull(),
    status: subscriptionStatus("status").default("pending").notNull(),
    paymentMethod: paymentMethod("payment_method").default("none").notNull(),
    /** Amount in US cents (3000 = $30). 0 for the free plan. */
    amountCents: integer("amount_cents").default(0).notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    /** Stripe Checkout session id or PayPal order id. */
    providerRef: text("provider_ref").unique(),
    /** Who activated it: "stripe", "paypal", "signup" or the admin's user id. */
    activatedBy: text("activated_by"),
    reminderSentAt: timestamp("reminder_sent_at", { withTimezone: true }),
    notes: text("notes"),
    ...timestamps,
  },
  (t) => [
    index("subscriptions_user_idx").on(t.userId),
    index("subscriptions_status_idx").on(t.status),
    index("subscriptions_ends_idx").on(t.endsAt),
  ],
);

// ─────────────────────────── Relations ───────────────────────────

export const toolsRelations = relations(tools, ({ many }) => ({
  runs: many(toolRuns),
  videos: many(videos),
}));

export const toolRunsRelations = relations(toolRuns, ({ one, many }) => ({
  tool: one(tools, { fields: [toolRuns.toolId], references: [tools.id] }),
  leads: many(leads),
}));

export const leadsRelations = relations(leads, ({ one, many }) => ({
  run: one(toolRuns, { fields: [leads.runId], references: [toolRuns.id] }),
  drafts: many(outreachDrafts),
}));

export const outreachDraftsRelations = relations(outreachDrafts, ({ one }) => ({
  lead: one(leads, { fields: [outreachDrafts.leadId], references: [leads.id] }),
}));

export const videosRelations = relations(videos, ({ one }) => ({
  tool: one(tools, { fields: [videos.toolId], references: [tools.id] }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  subscriptions: many(subscriptions),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  user: one(users, { fields: [subscriptions.userId], references: [users.id] }),
}));
