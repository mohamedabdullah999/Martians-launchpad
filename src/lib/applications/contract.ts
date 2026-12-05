/** Shared request/response contract between the form and POST /api/applications. */

export type SubmitResult =
  | { ok: true; id: string }
  | { ok: false; code: "invalid"; errors: Record<string, string> }
  | { ok: false; code: "not_configured" | "rate_limited" | "server_error" | "network_error" };

/** Anti-spam fields sent alongside the application. */
export type SpamGuard = {
  /** Honeypot: hidden from people, bots tend to fill it. Must be empty. */
  website: string;
  /** Milliseconds the visitor spent on the form before submitting. */
  elapsedMs: number;
};

export async function submitApplication(payload: Record<string, unknown>, guard: SpamGuard): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, _guard: guard }),
    });
    const data = (await res.json().catch(() => null)) as SubmitResult | null;
    if (data && typeof data === "object" && "ok" in data) return data;
    return { ok: false, code: res.status === 503 ? "not_configured" : "server_error" };
  } catch {
    return { ok: false, code: "network_error" };
  }
}
