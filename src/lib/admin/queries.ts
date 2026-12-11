import "server-only";
import { and, asc, count, desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { applications, mediaPosts, partners, services, settings, solutionItems, solutions } from "@/lib/db/schema";
import { defaultContent, type SiteSettings } from "@/lib/content/types";
import { like } from "drizzle-orm";
import { mergeSection, type SectionKey } from "@/lib/content/sections";

/** Admin read side: always fresh (no cache), includes unpublished rows. */

export const dbReady = () => getDb() !== null;

export async function adminSettings(): Promise<SiteSettings> {
  const db = getDb();
  if (!db) return defaultContent.site;
  const [row] = await db.select().from(settings).where(eq(settings.key, "site"));
  return { ...defaultContent.site, ...(row?.value as Partial<SiteSettings> | undefined) };
}

export async function adminServices() {
  return getDb()?.select().from(services).orderBy(asc(services.sort), asc(services.createdAt)) ?? [];
}

export async function adminPartners() {
  return getDb()?.select().from(partners).orderBy(asc(partners.sort), asc(partners.createdAt)) ?? [];
}

export async function adminSolutions() {
  return getDb()?.select().from(solutions).orderBy(asc(solutions.sort), asc(solutions.createdAt)) ?? [];
}

export async function adminSolution(slug: string) {
  const db = getDb();
  if (!db) return null;
  const [row] = await db.select().from(solutions).where(eq(solutions.slug, slug));
  return row ?? null;
}

export async function adminSolutionItems(solutionId: string, kind: string) {
  return (
    getDb()
      ?.select()
      .from(solutionItems)
      .where(and(eq(solutionItems.solutionId, solutionId), eq(solutionItems.kind, kind)))
      .orderBy(asc(solutionItems.sort), asc(solutionItems.createdAt)) ?? []
  );
}

export async function adminMedia() {
  return getDb()?.select().from(mediaPosts).orderBy(desc(mediaPosts.publishedAt)) ?? [];
}

export const PAGE_SIZE = 50;

export async function adminApplications(solutionSlug: string, page: number, status?: string) {
  const db = getDb();
  if (!db) return { rows: [], total: 0 };
  const where = and(
    eq(applications.solutionSlug, solutionSlug),
    status ? eq(applications.reviewStatus, status as "new") : undefined,
  );
  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(applications)
      .where(where)
      .orderBy(desc(applications.createdAt))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(applications).where(where),
  ]);
  return { rows, total };
}

export async function applicationCounts() {
  const db = getDb();
  if (!db) return [];
  return db
    .select({ slug: applications.solutionSlug, status: applications.reviewStatus, n: count() })
    .from(applications)
    .groupBy(applications.solutionSlug, applications.reviewStatus);
}

/** Saved value of one section merged with its defaults (fresh, no cache). */
export async function adminSection(key: SectionKey) {
  const db = getDb();
  if (!db) return { value: mergeSection(key, undefined), saved: false };
  const [row] = await db.select().from(settings).where(eq(settings.key, `section:${key}`));
  return { value: mergeSection(key, row?.value) as Record<string, unknown>, saved: Boolean(row) };
}

/** Visibility of every saved section, for the Pages overview. */
export async function adminSectionStates() {
  const db = getDb();
  if (!db) return new Map<string, boolean>();
  const rows = await db.select().from(settings).where(like(settings.key, "section:%"));
  return new Map(rows.map((r) => [r.key.slice("section:".length), (r.value as { visible?: boolean }).visible !== false]));
}
