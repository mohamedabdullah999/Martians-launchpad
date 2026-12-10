-- Services and partners get their own detail pages (/services/<slug>,
-- /partners/<slug>), a long description, and a "show on home page" flag.
ALTER TABLE "services" ADD COLUMN IF NOT EXISTS "slug" text;
--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN IF NOT EXISTS "details" text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN IF NOT EXISTS "image_url" text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN IF NOT EXISTS "featured" boolean DEFAULT true NOT NULL;
--> statement-breakpoint
UPDATE "services" SET "slug" = trim(both '-' from lower(regexp_replace("title", '[^a-zA-Z0-9]+', '-', 'g'))) WHERE "slug" IS NULL;
--> statement-breakpoint
UPDATE "services" SET "slug" = 'service-' || substr("id"::text, 1, 8) WHERE "slug" IS NULL OR "slug" = '';
--> statement-breakpoint
UPDATE "services" s SET "slug" = s."slug" || '-' || substr(s."id"::text, 1, 4)
  WHERE EXISTS (SELECT 1 FROM "services" o WHERE o."slug" = s."slug" AND o."id" < s."id");
--> statement-breakpoint
ALTER TABLE "services" ALTER COLUMN "slug" SET NOT NULL;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "services_slug_idx" ON "services" ("slug");
--> statement-breakpoint
ALTER TABLE "partners" ADD COLUMN IF NOT EXISTS "slug" text;
--> statement-breakpoint
ALTER TABLE "partners" ADD COLUMN IF NOT EXISTS "details" text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE "partners" ADD COLUMN IF NOT EXISTS "featured" boolean DEFAULT true NOT NULL;
--> statement-breakpoint
UPDATE "partners" SET "slug" = trim(both '-' from lower(regexp_replace("name", '[^a-zA-Z0-9]+', '-', 'g'))) WHERE "slug" IS NULL;
--> statement-breakpoint
UPDATE "partners" SET "slug" = 'partner-' || substr("id"::text, 1, 8) WHERE "slug" IS NULL OR "slug" = '';
--> statement-breakpoint
UPDATE "partners" s SET "slug" = s."slug" || '-' || substr(s."id"::text, 1, 4)
  WHERE EXISTS (SELECT 1 FROM "partners" o WHERE o."slug" = s."slug" AND o."id" < s."id");
--> statement-breakpoint
ALTER TABLE "partners" ALTER COLUMN "slug" SET NOT NULL;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "partners_slug_idx" ON "partners" ("slug");
