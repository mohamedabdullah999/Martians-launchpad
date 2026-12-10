// Runs db/migrations/*.sql in order, once each, before `next build`.
// Statements are split on "--> statement-breakpoint". Applied files are
// recorded in the _migrations table. Skips quietly when DATABASE_URL is unset
// (local builds without a database).
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.log("[migrate] DATABASE_URL not set, skipping migrations");
  process.exit(0);
}

// DATABASE_DRIVER=pg: plain Postgres over TCP (local or a regular server).
let sql;
if (process.env.DATABASE_DRIVER === "pg") {
  const { default: pg } = await import("pg");
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  sql = { query: async (text, params) => (await client.query(text, params)).rows, end: () => client.end() };
} else {
  sql = neon(url);
}
const dir = path.join(process.cwd(), "db", "migrations");

await sql.query(
  'CREATE TABLE IF NOT EXISTS "_migrations" ("name" text PRIMARY KEY, "applied_at" timestamptz NOT NULL DEFAULT now())',
);
const done = new Set((await sql.query('SELECT "name" FROM "_migrations"')).map((r) => r.name));
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

for (const file of files) {
  if (done.has(file)) continue;
  const text = await readFile(path.join(dir, file), "utf8");
  const statements = text
    .split("--> statement-breakpoint")
    .map((s) => s.trim())
    .filter((s) => s.replace(/--.*$/gm, "").trim());
  for (const statement of statements) await sql.query(statement);
  await sql.query('INSERT INTO "_migrations" ("name") VALUES ($1)', [file]);
  console.log(`[migrate] applied ${file} (${statements.length} statements)`);
}


// One-time seed: fill empty content tables with the starting content from
// db/seed/defaults.json, so the admin edits real rows from day one.
if (!done.has("seed_v1")) {
  const seed = JSON.parse(await readFile(path.join(process.cwd(), "db", "seed", "defaults.json"), "utf8"));
  await sql.query(
    'INSERT INTO "settings" ("key", "value") VALUES ($1, $2::jsonb) ON CONFLICT ("key") DO NOTHING',
    ["site", JSON.stringify(seed.site)],
  );
  const [{ n }] = await sql.query('SELECT count(*)::int AS n FROM "services"');
  if (n === 0) {
    for (const [i, s] of seed.services.entries()) {
      await sql.query(
        'INSERT INTO "services" ("slug", "title", "summary", "details", "icon", "sort") VALUES ($1, $2, $3, $4, $5, $6)',
        [s.slug, s.title, s.summary, s.details, s.icon, i],
      );
    }
  }
  const [lp] = await sql.query('SELECT "id" FROM "solutions" WHERE "slug" = $1', ["launchpad"]);
  const [{ m }] = await sql.query('SELECT count(*)::int AS m FROM "solution_items" WHERE "solution_id" = $1', [lp.id]);
  if (m === 0) {
    const rows = [
      ...seed.launchpad.programs.map((d, i) => ["program", d, i]),
      ...seed.launchpad.faqs.map((d, i) => ["faq", d, i]),
    ];
    for (const [kind, data, sort] of rows) {
      await sql.query('INSERT INTO "solution_items" ("solution_id", "kind", "data", "sort") VALUES ($1, $2, $3::jsonb, $4)', [
        lp.id, kind, JSON.stringify(data), sort,
      ]);
    }
  }
  await sql.query('INSERT INTO "_migrations" ("name") VALUES ($1)', ["seed_v1"]);
  console.log("[migrate] seeded starting content");
}
// seed_v2: placeholder long descriptions for the starting services.
if (!done.has("seed_v2")) {
  const seed = JSON.parse(await readFile(path.join(process.cwd(), "db", "seed", "defaults.json"), "utf8"));
  for (const s of seed.services) {
    await sql.query(
      'UPDATE "services" SET "details" = $1 WHERE "title" = $2 AND "details" = \'\'',
      [s.details, s.title],
    );
  }
  await sql.query('INSERT INTO "_migrations" ("name") VALUES ($1)', ["seed_v2"]);
  console.log("[migrate] added starting service descriptions");
}
console.log("[migrate] up to date");
await sql.end?.();
