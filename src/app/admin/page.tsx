import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { listApplications } from "@/lib/applications/store";
import { ACADEMIC_YEARS } from "@/lib/data/governorates";

export const metadata: Metadata = {
  title: "Applications",
  robots: { index: false, follow: false },
};

const statusLabel = { student: "Student", graduate: "Graduate", other: "Other" } as const;
const yearLabel = Object.fromEntries(ACADEMIC_YEARS.map((y) => [y.value, y.label]));

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Cairo",
});

async function ApplicationsTable() {
  await connection();
  const rows = await listApplications();

  if (rows === null) {
    return (
      <p className="rounded-xl border border-line bg-surface p-6 text-muted">
        The database is not connected. Add <code className="font-mono">DATABASE_URL</code> in your Vercel project
        settings, then redeploy.
      </p>
    );
  }
  if (rows.length === 0) {
    return <p className="rounded-xl border border-line bg-surface p-6 text-muted">No applications yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
        <thead className="bg-bg-alt text-muted">
          <tr>
            {["Received", "Name", "Phone", "Email", "Governorate", "Status", "Education", "Field", "Skills", "Why join"].map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-line align-top">
              <td className="px-4 py-3 whitespace-nowrap text-muted">{dateFmt.format(r.createdAt)}</td>
              <td className="px-4 py-3 font-semibold">{r.fullName}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <a href={`tel:${r.phone}`} className="text-primary-text hover:underline">{r.phone}</a>
              </td>
              <td className="px-4 py-3">
                <a href={`mailto:${r.email}`} className="text-primary-text hover:underline">{r.email}</a>
              </td>
              <td className="px-4 py-3">{r.governorate}</td>
              <td className="px-4 py-3">{statusLabel[r.status]}</td>
              <td className="px-4 py-3 text-muted">
                {r.status === "other"
                  ? r.background || "—"
                  : [r.university, r.faculty, r.department, r.status === "student" ? yearLabel[r.academicYear ?? ""] : `Class of ${r.graduationYear}`]
                      .filter(Boolean)
                      .join(" · ")}
              </td>
              <td className="px-4 py-3">{r.fieldOfInterest}</td>
              <td className="px-4 py-3 text-muted">{r.skills.join(", ")}</td>
              <td className="max-w-[320px] px-4 py-3 text-muted">{r.motivation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Applications</h1>
          <p className="text-muted">Newest first. Showing up to 500.</p>
        </div>
        <a href="/api/admin/applications.csv" className="rounded-full bg-accent px-5 py-3 font-semibold text-ink">
          Download CSV
        </a>
      </div>
      <Suspense fallback={<p className="text-muted">Loading applications…</p>}>
        <ApplicationsTable />
      </Suspense>
    </main>
  );
}
