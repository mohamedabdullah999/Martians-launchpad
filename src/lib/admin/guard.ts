import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { SESSION_COOKIE, verifySessionValue } from "@/lib/auth/session";

/** Second gate after the proxy: every admin page and action calls this. */
export async function requireAdmin() {
  await connection(); // per-request: the check reads the clock
  const store = await cookies();
  if (!(await verifySessionValue(store.get(SESSION_COOKIE)?.value))) redirect("/admin/login");
}
