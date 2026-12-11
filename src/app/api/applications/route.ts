import { NextResponse, type NextRequest } from "next/server";
import { applicationSchema } from "@/lib/validation/application";
import { saveApplication } from "@/lib/applications/store";
import { rateLimit } from "@/lib/rate-limit";
import type { SubmitResult } from "@/lib/applications/contract";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 4_000;

function reply(body: SubmitResult, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return reply({ ok: false, code: "invalid", errors: {} }, 413);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`apply:${ip}`)) {
    return reply({ ok: false, code: "rate_limited" }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, code: "invalid", errors: {} }, 400);
  }

  // Spam checks: a filled honeypot or an instant submission is treated as a bot.
  // Bots get a normal-looking reply and nothing is stored.
  const guard = (body._guard ?? {}) as {
    website?: unknown;
    elapsedMs?: unknown;
  };
  const honeypotFilled =
    typeof guard.website === "string" && guard.website.trim() !== "";
  const tooFast =
    typeof guard.elapsedMs === "number" && guard.elapsedMs < MIN_FILL_MS;
  if (honeypotFilled || tooFast) {
    return reply({ ok: true, id: "ignored" }, 201);
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "");
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return reply({ ok: false, code: "invalid", errors }, 422);
  }

  const saved = await saveApplication(parsed.data);
  if (saved.ok) return reply({ ok: true, id: saved.id }, 201);
  if (saved.reason === "not_configured")
    return reply({ ok: false, code: "not_configured" }, 503);
  return reply({ ok: false, code: "server_error" }, 500);
}
