import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let db: ReturnType<typeof drizzle<typeof schema>> | null = null;

/** Returns null when DATABASE_URL is not set, so callers can answer honestly. */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  db ??= drizzle(neon(url), { schema });
  return db;
}
