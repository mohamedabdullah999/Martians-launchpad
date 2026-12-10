-- Applications from solution forms (Launchpad first).
CREATE TABLE IF NOT EXISTS "applications" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "full_name" text NOT NULL,
  "phone" text NOT NULL,
  "email" text NOT NULL,
  "governorate" text NOT NULL,
  "status" text NOT NULL,
  "university" text,
  "faculty" text,
  "department" text,
  "academic_year" text,
  "graduation_year" text,
  "background" text,
  "field_of_interest" text NOT NULL,
  "skills" jsonb NOT NULL,
  "motivation" text NOT NULL,
  "consent_at" timestamp with time zone NOT NULL,
  "review_status" text DEFAULT 'new' NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "applications_created_at_idx" ON "applications" ("created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "applications_email_idx" ON "applications" ("email");
