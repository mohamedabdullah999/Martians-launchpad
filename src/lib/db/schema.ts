/**
 * Database schema (Neon Postgres, Drizzle ORM).
 *
 * The SQL that creates these tables lives in db/migrations/*.sql and runs on
 * every Vercel build (scripts/migrate.mjs). Keep both in step: change the SQL
 * first, then mirror it here. Each table maps 1:1 to a future Laravel model,
 * see docs/ARCHITECTURE.md.
 */
import { boolean, index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

/** Site-wide editable values (hero text, about, contact, social links…). One row per key. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const services = pgTable(
  "services",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Page address: /services/<slug>. */
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    summary: text("summary").notNull().default(""),
    /** Long text for the service's own page. */
    details: text("details").notNull().default(""),
    imageUrl: text("image_url").notNull().default(""),
    /** Name of an icon from the built-in set (see components/ui/Icon.tsx). */
    icon: text("icon").notNull().default("code"),
    sort: integer("sort").notNull().default(0),
    /** published = has a page and is listed; featured = also shown on the home page. */
    published: boolean("published").notNull().default(true),
    featured: boolean("featured").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("services_sort_idx").on(t.sort)],
);

export const partners = pgTable(
  "partners",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Page address: /partners/<slug>. */
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    logoUrl: text("logo_url").notNull().default(""),
    websiteUrl: text("website_url").notNull().default(""),
    description: text("description").notNull().default(""),
    details: text("details").notNull().default(""),
    sort: integer("sort").notNull().default(0),
    published: boolean("published").notNull().default(true),
    featured: boolean("featured").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("partners_sort_idx").on(t.sort)],
);

/**
 * A product/solution of Martians. Each one has its own page at
 * /solutions/<slug>. Launchpad (slug "launchpad") is the first.
 */
export const solutions = pgTable(
  "solutions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    tagline: text("tagline").notNull().default(""),
    summary: text("summary").notNull().default(""),
    logoUrl: text("logo_url").notNull().default(""),
    /** live = page is open · soon = card shows "Coming soon", no link. */
    status: text("status", { enum: ["live", "soon"] }).notNull().default("live"),
    /** Free-form page content for the solution's own landing page (hero texts etc.). */
    content: jsonb("content").$type<Record<string, unknown>>().notNull().default({}),
    sort: integer("sort").notNull().default(0),
    published: boolean("published").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("solutions_sort_idx").on(t.sort)],
);

/**
 * Repeating content inside a solution's page: programs/tracks, FAQ entries…
 * `kind` says which list; `data` holds the fields for that kind.
 */
export const solutionItems = pgTable(
  "solution_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    solutionId: uuid("solution_id")
      .notNull()
      .references(() => solutions.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    data: jsonb("data").$type<Record<string, unknown>>().notNull(),
    sort: integer("sort").notNull().default(0),
    published: boolean("published").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("solution_items_lookup_idx").on(t.solutionId, t.kind, t.sort)],
);

export const mediaPosts = pgTable(
  "media_posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: text("kind", { enum: ["image", "video", "text"] }).notNull(),
    title: text("title").notNull(),
    body: text("body").notNull().default(""),
    /** Image URL, or a YouTube/Vimeo/MP4 link for videos. Empty for text posts. */
    mediaUrl: text("media_url").notNull().default(""),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
    published: boolean("published").notNull().default(true),
    ...timestamps,
  },
  (t) => [index("media_posts_published_at_idx").on(t.publishedAt)],
);

export const applications = pgTable(
  "applications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    /** Which solution's form this came from. */
    solutionSlug: text("solution_slug").notNull().default("launchpad"),

    fullName: text("full_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    governorate: text("governorate").notNull(),

    status: text("status", { enum: ["student", "graduate", "other"] }).notNull(),
    university: text("university"),
    faculty: text("faculty"),
    department: text("department"),
    academicYear: text("academic_year"),
    graduationYear: text("graduation_year"),
    background: text("background"),

    fieldOfInterest: text("field_of_interest").notNull(),
    skills: jsonb("skills").$type<string[]>().notNull(),
    motivation: text("motivation").notNull(),

    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    /** Review workflow for the team: new → contacted → accepted / declined. */
    reviewStatus: text("review_status", { enum: ["new", "contacted", "accepted", "declined"] })
      .notNull()
      .default("new"),
  },
  (t) => [
    index("applications_created_at_idx").on(t.createdAt),
    index("applications_email_idx").on(t.email),
    index("applications_solution_created_idx").on(t.solutionSlug, t.createdAt),
  ],
);

export type ApplicationRow = typeof applications.$inferSelect;
export type ServiceRow = typeof services.$inferSelect;
export type PartnerRow = typeof partners.$inferSelect;
export type SolutionRow = typeof solutions.$inferSelect;
export type SolutionItemRow = typeof solutionItems.$inferSelect;
export type MediaPostRow = typeof mediaPosts.$inferSelect;
