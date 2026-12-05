import { connection } from "next/server";
import { listApplications } from "@/lib/applications/store";

const columns = [
  ["createdAt", "Received"],
  ["fullName", "Full name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["governorate", "Governorate"],
  ["status", "Status"],
  ["university", "University"],
  ["faculty", "Faculty"],
  ["department", "Department"],
  ["academicYear", "Academic year"],
  ["graduationYear", "Graduation year"],
  ["background", "Background"],
  ["fieldOfInterest", "Field of interest"],
  ["skills", "Skills"],
  ["motivation", "Why join"],
  ["reviewStatus", "Review status"],
] as const;

function cell(value: unknown): string {
  if (value === null || value === undefined) return "";
  let s = value instanceof Date ? value.toISOString() : Array.isArray(value) ? value.join("; ") : String(value);
  // Stop spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Protected by src/proxy.ts (Basic Auth). */
export async function GET() {
  await connection();
  const rows = await listApplications(10_000);
  if (rows === null) return new Response("Database not configured", { status: 503 });

  const lines = [columns.map(([, label]) => label).join(",")];
  for (const r of rows) lines.push(columns.map(([key]) => cell(r[key])).join(","));

  // BOM so Excel opens Arabic names correctly.
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="applications-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
