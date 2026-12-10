-- Martians parent site: editable content for the admin dashboard.
CREATE TABLE IF NOT EXISTS "settings" (
  "key" text PRIMARY KEY NOT NULL,
  "value" jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "services" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "summary" text DEFAULT '' NOT NULL,
  "icon" text DEFAULT 'code' NOT NULL,
  "sort" integer DEFAULT 0 NOT NULL,
  "published" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "services_sort_idx" ON "services" ("sort");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "partners" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "logo_url" text DEFAULT '' NOT NULL,
  "website_url" text DEFAULT '' NOT NULL,
  "description" text DEFAULT '' NOT NULL,
  "sort" integer DEFAULT 0 NOT NULL,
  "published" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "partners_sort_idx" ON "partners" ("sort");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "solutions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "tagline" text DEFAULT '' NOT NULL,
  "summary" text DEFAULT '' NOT NULL,
  "logo_url" text DEFAULT '' NOT NULL,
  "status" text DEFAULT 'live' NOT NULL,
  "content" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "sort" integer DEFAULT 0 NOT NULL,
  "published" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "solutions_sort_idx" ON "solutions" ("sort");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "solution_items" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "solution_id" uuid NOT NULL REFERENCES "solutions"("id") ON DELETE CASCADE,
  "kind" text NOT NULL,
  "data" jsonb NOT NULL,
  "sort" integer DEFAULT 0 NOT NULL,
  "published" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "solution_items_lookup_idx" ON "solution_items" ("solution_id", "kind", "sort");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "media_posts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "kind" text NOT NULL,
  "title" text NOT NULL,
  "body" text DEFAULT '' NOT NULL,
  "media_url" text DEFAULT '' NOT NULL,
  "published_at" timestamp with time zone DEFAULT now() NOT NULL,
  "published" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "media_posts_published_at_idx" ON "media_posts" ("published_at");
--> statement-breakpoint
ALTER TABLE "applications" ADD COLUMN IF NOT EXISTS "solution_slug" text DEFAULT 'launchpad' NOT NULL;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "applications_solution_created_idx" ON "applications" ("solution_slug", "created_at");
--> statement-breakpoint
-- Launchpad is the first solution. Its page texts and lists start from the
-- defaults in code until the admin edits them.
INSERT INTO "solutions" ("slug", "name", "tagline", "summary", "sort")
VALUES ('launchpad', 'Martians Launchpad', 'From Learn to Earn',
  'Technical courses, career preparation and an evaluated internship on real Martians client projects.', 0)
ON CONFLICT ("slug") DO NOTHING;
