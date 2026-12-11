import "server-only";
import { and, asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "@/lib/db/client";
import { mediaPosts, partners, services, settings, solutionItems, solutions } from "@/lib/db/schema";
import { mergeSection, type SectionData, type SectionKey } from "./sections";
import {
  defaultContent,
  type Faq,
  type MediaPost,
  type Partner,
  type Program,
  type Service,
  type SiteSettings,
  type Solution,
} from "./types";

/**
 * Public read side of the CMS.
 *
 * Every getter is cached ("use cache") and tagged, so public pages are served
 * from cache and the database is only hit after the admin changes something
 * (the admin actions call updateTag with the same tag). This is what lets the
 * site take heavy traffic on a free database.
 *
 * Without DATABASE_URL (local preview) or on a read error, the getters fall
 * back to db/seed/defaults.json so the site still renders.
 */

export const tags = {
  site: "site",
  services: "services",
  partners: "partners",
  solutions: "solutions",
  solution: (slug: string) => `solution:${slug}`,
  media: "media",
  section: (key: string) => `section:${key}`,
} as const;

function cached(tag: string) {
  cacheTag(tag);
  // Admin edits expire the tag immediately; this is only a safety net.
  cacheLife("days");
}

async function safe<T>(label: string, run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch (error) {
    console.error(`[content] ${label} failed, using defaults`, error);
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cached(tags.site);
  const db = getDb();
  if (!db) return defaultContent.site;
  return safe(
    "settings",
    async () => {
      const [row] = await db.select().from(settings).where(eq(settings.key, "site"));
      return { ...defaultContent.site, ...(row?.value as Partial<SiteSettings> | undefined) };
    },
    defaultContent.site,
  );
}

const fallbackServices: Service[] = defaultContent.services.map((s, i) => ({
  id: `default-${i}`,
  imageUrl: "",
  featured: true,
  ...s,
}));

const serviceColumns = {
  id: services.id,
  slug: services.slug,
  title: services.title,
  summary: services.summary,
  details: services.details,
  imageUrl: services.imageUrl,
  icon: services.icon,
  featured: services.featured,
};

export async function getServices(): Promise<Service[]> {
  "use cache";
  cached(tags.services);
  const db = getDb();
  if (!db) return fallbackServices;
  return safe(
    "services",
    () =>
      db
        .select(serviceColumns)
        .from(services)
        .where(eq(services.published, true))
        .orderBy(asc(services.sort), asc(services.createdAt)),
    fallbackServices,
  );
}

const partnerColumns = {
  id: partners.id,
  slug: partners.slug,
  name: partners.name,
  logoUrl: partners.logoUrl,
  websiteUrl: partners.websiteUrl,
  description: partners.description,
  details: partners.details,
  featured: partners.featured,
};

/** One service by page address (published only). Reuses the cached list. */
export async function getService(slug: string): Promise<Service | null> {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}

/** One partner by page address (published only). Reuses the cached list. */
export async function getPartner(slug: string): Promise<Partner | null> {
  return (await getPartners()).find((p) => p.slug === slug) ?? null;
}

export async function getPartners(): Promise<Partner[]> {
  "use cache";
  cached(tags.partners);
  const db = getDb();
  if (!db) return [];
  return safe(
    "partners",
    () =>
      db
        .select(partnerColumns)
        .from(partners)
        .where(eq(partners.published, true))
        .orderBy(asc(partners.sort), asc(partners.createdAt)),
    [],
  );
}

const fallbackSolutions: Solution[] = [
  {
    id: "default-launchpad",
    slug: "launchpad",
    name: "Martians Launchpad",
    tagline: "From Learn to Earn",
    summary:
      "Technical courses, career preparation and an evaluated internship on real Martians client projects.",
    logoUrl: "",
    status: "live",
  },
];

const solutionColumns = {
  id: solutions.id,
  slug: solutions.slug,
  name: solutions.name,
  tagline: solutions.tagline,
  summary: solutions.summary,
  logoUrl: solutions.logoUrl,
  status: solutions.status,
};

export async function getSolutions(): Promise<Solution[]> {
  "use cache";
  cached(tags.solutions);
  const db = getDb();
  if (!db) return fallbackSolutions;
  return safe(
    "solutions",
    () =>
      db
        .select(solutionColumns)
        .from(solutions)
        .where(eq(solutions.published, true))
        .orderBy(asc(solutions.sort), asc(solutions.createdAt)),
    fallbackSolutions,
  );
}

export async function getSolution(slug: string): Promise<Solution | null> {
  "use cache";
  cached(tags.solution(slug));
  const db = getDb();
  const fallback = fallbackSolutions.find((s) => s.slug === slug) ?? null;
  if (!db) return fallback;
  return safe(
    "solution",
    async () => {
      const [row] = await db
        .select(solutionColumns)
        .from(solutions)
        .where(and(eq(solutions.slug, slug), eq(solutions.published, true)));
      return row ?? null;
    },
    fallback,
  );
}

async function getItems<T>(slug: string, kind: string, fallback: T[]): Promise<T[]> {
  const db = getDb();
  if (!db) return fallback;
  return safe(
    `items ${slug}/${kind}`,
    async () => {
      const rows = await db
        .select({ id: solutionItems.id, data: solutionItems.data })
        .from(solutionItems)
        .innerJoin(solutions, eq(solutions.id, solutionItems.solutionId))
        .where(and(eq(solutions.slug, slug), eq(solutionItems.kind, kind), eq(solutionItems.published, true)))
        .orderBy(asc(solutionItems.sort), asc(solutionItems.createdAt));
      return rows.map((r) => ({ ...(r.data as object), id: r.id }) as T);
    },
    fallback,
  );
}

export async function getLaunchpadPrograms(): Promise<Program[]> {
  "use cache";
  cached(tags.solution("launchpad"));
  return getItems<Program>(
    "launchpad",
    "program",
    defaultContent.launchpad.programs.map((p, i) => ({ id: `default-${i}`, ...p })),
  );
}

export async function getLaunchpadFaqs(): Promise<Faq[]> {
  "use cache";
  cached(tags.solution("launchpad"));
  return getItems<Faq>(
    "launchpad",
    "faq",
    defaultContent.launchpad.faqs.map((f, i) => ({ id: `default-${i}`, ...f })),
  );
}

export async function getMediaPosts(limit = 60): Promise<MediaPost[]> {
  "use cache";
  cached(tags.media);
  const db = getDb();
  if (!db) return [];
  return safe(
    "media",
    async () => {
      const rows = await db
        .select({
          id: mediaPosts.id,
          kind: mediaPosts.kind,
          title: mediaPosts.title,
          body: mediaPosts.body,
          mediaUrl: mediaPosts.mediaUrl,
          publishedAt: mediaPosts.publishedAt,
        })
        .from(mediaPosts)
        .where(eq(mediaPosts.published, true))
        .orderBy(desc(mediaPosts.publishedAt))
        .limit(limit);
      return rows.map((r) => ({ ...r, publishedAt: r.publishedAt.toISOString() }));
    },
    [],
  );
}

export type Feature = { id: string; title: string; text: string };

/** Lists of a generic solution page (any solution other than Launchpad). */
export async function getSolutionLists(slug: string): Promise<{ features: Feature[]; faqs: Faq[] }> {
  "use cache";
  cached(tags.solution(slug));
  const [features, faqs] = await Promise.all([getItems<Feature>(slug, "feature", []), getItems<Faq>(slug, "faq", [])]);
  return { features, faqs };
}

/** One page section (text, switches and lists edited under Dashboard → Pages), merged with its defaults. */
export async function getSection<K extends SectionKey>(key: K): Promise<SectionData<K>> {
  "use cache";
  cached(tags.section(key));
  const db = getDb();
  if (!db) return mergeSection(key, undefined);
  return safe(
    `section ${key}`,
    async () => {
      const [row] = await db.select().from(settings).where(eq(settings.key, `section:${key}`));
      return mergeSection(key, row?.value);
    },
    mergeSection(key, undefined),
  );
}

/** Several sections at once. */
export async function getSections<K extends SectionKey>(keys: K[]): Promise<{ [P in K]: SectionData<P> }> {
  const values = await Promise.all(keys.map((k) => getSection(k)));
  return Object.fromEntries(keys.map((k, i) => [k, values[i]])) as unknown as { [P in K]: SectionData<P> };
}
