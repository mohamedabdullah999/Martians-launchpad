import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

type Db = ReturnType<typeof drizzleNeon<typeof schema>>;
let db: Db | null = null;

/**
 * Returns null when DATABASE_URL is not set, so callers can answer honestly.
 *
 * Neon's HTTP driver is used on Vercel (no connection pool to exhaust under
 * traffic spikes). DATABASE_DRIVER=pg switches to a normal pooled TCP
 * connection, for local Postgres or a regular server.
 */
export function getDb(): Db | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!db) {
    db =
      process.env.DATABASE_DRIVER === "pg"
        ? (drizzlePg(new Pool({ connectionString: url, max: 10 }), { schema }) as unknown as Db)
        : drizzleNeon(neon(url), { schema });
  }
  return db;
}
