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
