import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const applications = pgTable(
  "applications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),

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
  (t) => [index("applications_created_at_idx").on(t.createdAt), index("applications_email_idx").on(t.email)],
);

export type ApplicationRow = typeof applications.$inferSelect;
export type NewApplicationRow = typeof applications.$inferInsert;
