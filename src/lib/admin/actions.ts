"use server";

import { and, eq } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db/client";
import { applications, mediaPosts, partners, services, settings, solutionItems, solutions } from "@/lib/db/schema";
import { tags } from "@/lib/content/queries";
import { defaultContent } from "@/lib/content/types";
import { itemKinds } from "@/lib/content/solution-kinds";
import { isSectionKey, sectionDefs } from "@/lib/content/sections";
import { adminConfigured, createSessionValue, safeEqual, SESSION_COOKIE, SESSION_TTL_MS } from "@/lib/auth/session";
import { rateLimit } from "@/lib/rate-limit";
import { requireAdmin } from "./guard";
import { resolveImage } from "./upload";

/**
 * Admin write side. Every action: checks the session, validates input,
 * writes to Postgres, then expires the matching cache tag so the public
 * page shows the change on the next request.
 */

export type ActionResult = { ok: boolean; message: string } | null;

const ok = (message = "Saved"): ActionResult => ({ ok: true, message });
const fail = (message: string): ActionResult => ({ ok: false, message });

function db() {
  const d = getDb();
  if (!d) throw new Error("The database is not connected (DATABASE_URL).");
  return d;
}

/** Runs an admin mutation with the session check and friendly errors. */
async function run(work: () => Promise<ActionResult>): Promise<ActionResult> {
  await requireAdmin();
  try {
    return await work();
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof z.ZodError) return fail(error.issues[0]?.message ?? "Check the form.");
    console.error("[admin]", error);
    const pgCode = (error as { cause?: { code?: string } })?.cause?.code ?? (error as { code?: string })?.code;
    if (pgCode === "23505") return fail("That value is already used. Choose another one.");
    // Our own messages (upload, not configured…) are safe to show; database errors are not.
    if (error instanceof Error && error.message && !error.message.startsWith("Failed query")) return fail(error.message);
    return fail("Something went wrong. Try again.");
  }
}

const str = (form: FormData, key: string) => String(form.get(key) ?? "").trim();
const bool = (form: FormData, key: string) => form.get(key) === "on";
const int = (form: FormData, key: string) => Number.parseInt(str(form, key) || "0", 10) || 0;
const required = (label: string) => z.string().min(1, `${label} is required.`).max(2000);
const optionalUrl = z
  .string()
  .max(2000)
  .refine((v) => v === "" || /^https?:\/\//.test(v), "Links must start with http:// or https://");

/* ---------------- Auth ---------------- */

export async function login(_: ActionResult, form: FormData): Promise<ActionResult> {
  if (!adminConfigured()) return fail("The admin login is not set up yet.");
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`login:${ip}`, 8, 15 * 60 * 1000)) return fail("Too many attempts. Wait 15 minutes.");

  const userOk = safeEqual(str(form, "username"), process.env.ADMIN_USERNAME!);
  const passOk = safeEqual(String(form.get("password") ?? ""), process.env.ADMIN_PASSWORD!);
  if (!userOk || !passOk) return fail("Wrong username or password.");

  (await cookies()).set(SESSION_COOKIE, await createSessionValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------------- Site settings ---------------- */

export async function saveSettings(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    // Only the fields present in the form are changed (page texts moved to Pages).
    const [current] = await db().select().from(settings).where(eq(settings.key, "site"));
    const value: Record<string, string> = { ...defaultContent.site, ...((current?.value as Record<string, string>) ?? {}) };
    for (const key of Object.keys(defaultContent.site)) if (form.has(key)) value[key] = str(form, key);
    if (!value.companyName) return fail("Company name is required.");
    for (const k of ["facebook", "instagram", "linkedin", "tiktok", "youtube"]) optionalUrl.parse(value[k]);
    await db()
      .insert(settings)
      .values({ key: "site", value })
      .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
    updateTag(tags.site);
    return ok();
  });
}

/** Page address from a title: latin letters/digits joined by dashes; random if none (e.g. Arabic titles). */
function slugify(value: string, prefix: string) {
  const base = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base || `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

/* ---------------- Page sections ---------------- */

const clip = (v: unknown, max = 4000) => String(v ?? "").slice(0, max);

/** Saves one page section. The value is rebuilt from the section's definition, so only known fields are stored. */
export async function saveSection(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const key = str(form, "key");
    if (!isSectionKey(key)) return fail("Unknown section.");
    const def = sectionDefs[key];
    let input: Record<string, unknown>;
    try {
      input = JSON.parse(String(form.get("value") ?? "{}"));
    } catch {
      return fail("Could not read the form. Reload and try again.");
    }
    const value: Record<string, unknown> = { visible: input.visible !== false };
    for (const f of def.fields) value[f.name] = f.type === "toggle" ? input[f.name] === true : clip(input[f.name]);
    for (const list of def.lists ?? []) {
      const rows = Array.isArray(input[list.name]) ? (input[list.name] as Record<string, unknown>[]) : [];
      const defaults = (def.defaults[list.name] as unknown[]) ?? [];
      const kept = (list.fixed ? rows.slice(0, defaults.length) : rows.slice(0, 50)).map((row) => {
        const out: Record<string, unknown> = { visible: row?.visible !== false };
        for (const f of list.fields) out[f.name] = clip(row?.[f.name], 2000);
        return out;
      });
      value[list.name] = kept;
    }
    await db()
      .insert(settings)
      .values({ key: `section:${key}`, value })
      .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
    updateTag(tags.section(key));
    return ok();
  });
}

/** Back to the original texts for one section. */
export async function resetSection(key: string) {
  await run(async () => {
    if (!isSectionKey(key)) return fail("Unknown section.");
    await db().delete(settings).where(eq(settings.key, `section:${key}`));
    updateTag(tags.section(key));
    return ok();
  });
}

/* ---------------- Services ---------------- */

export async function saveService(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const title = required("Title").parse(str(form, "title"));
    const values = {
      title,
      slug: slugSchema.parse(str(form, "slug") || slugify(title, "service")),
      summary: str(form, "summary"),
      details: str(form, "details"),
      imageUrl: optionalUrl.parse(await resolveImage(form, "imageUrl")),
      icon: str(form, "icon") || "code",
      sort: int(form, "sort"),
      published: bool(form, "published"),
      featured: bool(form, "featured"),
      updatedAt: new Date(),
    };
    const id = str(form, "id");
    if (id) await db().update(services).set(values).where(eq(services.id, id));
    else await db().insert(services).values(values);
    updateTag(tags.services);
    return ok(id ? "Saved" : "Added");
  });
}

export async function deleteService(id: string) {
  await run(async () => {
    await db().delete(services).where(eq(services.id, id));
    updateTag(tags.services);
    return ok();
  });
}

/* ---------------- Partners ---------------- */

export async function savePartner(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const name = required("Name").parse(str(form, "name"));
    const values = {
      name,
      slug: slugSchema.parse(str(form, "slug") || slugify(name, "partner")),
      details: str(form, "details"),
      featured: bool(form, "featured"),
      logoUrl: optionalUrl.parse(await resolveImage(form, "logoUrl")),
      websiteUrl: optionalUrl.parse(str(form, "websiteUrl")),
      description: str(form, "description"),
      sort: int(form, "sort"),
      published: bool(form, "published"),
      updatedAt: new Date(),
    };
    const id = str(form, "id");
    if (id) await db().update(partners).set(values).where(eq(partners.id, id));
    else await db().insert(partners).values(values);
    updateTag(tags.partners);
    return ok(id ? "Saved" : "Added");
  });
}

export async function deletePartner(id: string) {
  await run(async () => {
    await db().delete(partners).where(eq(partners.id, id));
    updateTag(tags.partners);
    return ok();
  });
}

/* ---------------- Solutions ---------------- */

const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Page address: lowercase letters, numbers and dashes only.")
  .max(60);

export async function saveSolution(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const id = str(form, "id");
    const slug = slugSchema.parse(str(form, "slug"));
    const values = {
      slug,
      name: required("Name").parse(str(form, "name")),
      tagline: str(form, "tagline"),
      summary: str(form, "summary"),
      logoUrl: optionalUrl.parse(await resolveImage(form, "logoUrl")),
      status: (str(form, "status") === "soon" ? "soon" : "live") as "live" | "soon",
      sort: int(form, "sort"),
      published: bool(form, "published"),
      updatedAt: new Date(),
    };
    if (id) {
      const [before] = await db().select({ slug: solutions.slug }).from(solutions).where(eq(solutions.id, id));
      if (before?.slug === "launchpad" && slug !== "launchpad") return fail("Launchpad's page address cannot change.");
      await db().update(solutions).set(values).where(eq(solutions.id, id));
      if (before && before.slug !== slug) updateTag(tags.solution(before.slug));
    } else {
      await db().insert(solutions).values(values);
    }
    updateTag(tags.solutions);
    updateTag(tags.solution(slug));
    if (!id) redirect(`/admin/solutions/${slug}`);
    return ok();
  });
}

export async function deleteSolution(id: string) {
  await run(async () => {
    const [row] = await db().select({ slug: solutions.slug }).from(solutions).where(eq(solutions.id, id));
    if (row?.slug === "launchpad") return fail("Launchpad cannot be deleted. Unpublish it instead.");
    await db().delete(solutions).where(eq(solutions.id, id));
    updateTag(tags.solutions);
    if (row) updateTag(tags.solution(row.slug));
    return ok();
  });
  redirect("/admin/solutions");
}

export async function saveSolutionItem(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const kind = itemKinds[str(form, "kind")];
    if (!kind) return fail("Unknown list.");
    const solutionId = str(form, "solutionId");
    const slug = str(form, "slug");
    const data: Record<string, unknown> = {};
    for (const f of kind.fields) {
      const v = str(form, f.name);
      data[f.name] =
        f.type === "list"
          ? v
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : v;
    }
    required(kind.fields.find((f) => f.name === kind.titleField)!.label).parse(data[kind.titleField]);
    const values = { data, sort: int(form, "sort"), published: bool(form, "published"), updatedAt: new Date() };
    const id = str(form, "id");
    if (id) {
      await db()
        .update(solutionItems)
        .set(values)
        .where(and(eq(solutionItems.id, id), eq(solutionItems.solutionId, solutionId)));
    } else {
      await db().insert(solutionItems).values({ ...values, solutionId, kind: kind.kind });
    }
    updateTag(tags.solution(slug));
    return ok(id ? "Saved" : "Added");
  });
}

export async function deleteSolutionItem(id: string, slug: string) {
  await run(async () => {
    await db().delete(solutionItems).where(eq(solutionItems.id, id));
    updateTag(tags.solution(slug));
    return ok();
  });
}

/* ---------------- Media ---------------- */

export async function saveMedia(_: ActionResult, form: FormData): Promise<ActionResult> {
  return run(async () => {
    const kind = z.enum(["image", "video", "text"]).parse(str(form, "kind"));
    const mediaUrl =
      kind === "image" ? await resolveImage(form, "mediaUrl") : kind === "video" ? str(form, "videoUrl") : "";
    optionalUrl.parse(mediaUrl);
    if (kind !== "text" && !mediaUrl) return fail(kind === "image" ? "Add an image." : "Add a video link.");
    const date = str(form, "publishedAt");
    const values = {
      kind,
      title: required("Title").parse(str(form, "title")),
      body: str(form, "body"),
      mediaUrl,
      // The form sends Cairo local time (UTC+2) without a zone.
      publishedAt: date ? new Date(`${date}:00+02:00`) : new Date(),
      published: bool(form, "published"),
      updatedAt: new Date(),
    };
    const id = str(form, "id");
    if (id) await db().update(mediaPosts).set(values).where(eq(mediaPosts.id, id));
    else await db().insert(mediaPosts).values(values);
    updateTag(tags.media);
    return ok(id ? "Saved" : "Published");
  });
}

export async function deleteMedia(id: string) {
  await run(async () => {
    await db().delete(mediaPosts).where(eq(mediaPosts.id, id));
    updateTag(tags.media);
    return ok();
  });
}

/* ---------------- Applications ---------------- */

const reviewStatuses = ["new", "contacted", "accepted", "declined"] as const;

export async function setApplicationStatus(id: string, status: string) {
  await run(async () => {
    const value = z.enum(reviewStatuses).parse(status);
    await db().update(applications).set({ reviewStatus: value }).where(eq(applications.id, id));
    return ok();
  });
}
