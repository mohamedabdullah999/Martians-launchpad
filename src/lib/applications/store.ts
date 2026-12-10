import "server-only";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { applications, type ApplicationRow } from "@/lib/db/schema";
import type { Application } from "@/lib/validation/application";

export type SaveResult = { ok: true; id: string } | { ok: false; reason: "not_configured" | "error" };

/**
 * Storage boundary. Today: Neon Postgres. To add an email notification or
 * move to another backend, change this file only; the API route and the
 * form stay the same.
 */
export async function saveApplication(data: Application, solutionSlug = "launchpad"): Promise<SaveResult> {
  const db = getDb();
  if (!db) return { ok: false, reason: "not_configured" };

  const isUni = data.status === "student" || data.status === "graduate";
  try {
    const [row] = await db
      .insert(applications)
      .values({
        solutionSlug,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        governorate: data.governorate,
        status: data.status,
        university: isUni ? data.university : null,
        faculty: isUni ? data.faculty : null,
        department: isUni ? data.department : null,
        academicYear: data.status === "student" ? data.academicYear : null,
        graduationYear: data.status === "graduate" ? data.graduationYear : null,
        background: data.status === "other" ? data.background || null : null,
        fieldOfInterest: data.fieldOfInterest,
        skills: data.skills,
        motivation: data.motivation,
        consentAt: new Date(),
      })
      .returning({ id: applications.id });
    return { ok: true, id: row.id };
  } catch (error) {
    console.error("[applications] insert failed", error);
    return { ok: false, reason: "error" };
  }
}

/** All applications of one solution, newest first (CSV export). */
export async function listApplications(solutionSlug: string, limit = 50_000): Promise<ApplicationRow[] | null> {
  const db = getDb();
  if (!db) return null;
  return db
    .select()
    .from(applications)
    .where(eq(applications.solutionSlug, solutionSlug))
    .orderBy(desc(applications.createdAt))
    .limit(limit);
}
