import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  adminApplications,
  adminSolution,
  dbReady,
  PAGE_SIZE,
} from "@/lib/admin/queries";
import { ACADEMIC_YEARS } from "@/lib/data/governorates";
import { DbMissing, Empty, PageHeader } from "@/components/admin/layout";
import { buttonStyles, cn } from "@/components/ui/primitives";
import { StatusSelect } from "./StatusSelect";

export const metadata: Metadata = { title: "Applications" };

const statusLabel = {
  student: "Student",
  graduate: "Graduate",
  other: "Other",
} as const;
const yearLabel = Object.fromEntries(
  ACADEMIC_YEARS.map((y) => [y.value, y.label]),
);
const filters = ["", "new", "contacted", "accepted", "declined"] as const;
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Cairo",
});

export default async function ApplicationsPage({
  params,
  searchParams,
}: PageProps<"/admin/solutions/[slug]/applications">) {
  if (!dbReady()) return <DbMissing />;
  const { slug } = await params;
  const sp = await searchParams;
  const s = await adminSolution(slug);
  if (!s) notFound();

  const status =
    typeof sp.status === "string" && filters.includes(sp.status as never)
      ? sp.status
      : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const { rows, total } = await adminApplications(
    slug,
    page,
    status || undefined,
  );
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const href = (p: number, st = status) =>
    `?${new URLSearchParams({ ...(st ? { status: st } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`;

  return (
    <>
      <Link
        href={`/admin/solutions/${slug}`}
        className="text-sm font-semibold text-primary-text hover:underline"
      >
        ← {s.name}
      </Link>
      <PageHeader
        title={`${s.name} applications`}
        text={`${total} ${status || "total"}. Newest first. Change the status as you follow up.`}
        actions={
          <a
            href={`/api/admin/applications.csv?solution=${slug}`}
            className={cn(buttonStyles.primary, buttonStyles.sizeSm)}
          >
            Download CSV
          </a>
        }
      />
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f || "all"}
            href={href(1, f)}
            aria-current={f === status ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold capitalize",
              f === status
                ? "border-transparent bg-text text-bg"
                : "border-line-strong text-muted hover:text-text",
            )}
          >
            {f || "All"}
          </Link>
        ))}
      </nav>
      {rows.length === 0 ? (
        <Empty>No applications here yet.</Empty>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[1150px] border-collapse text-left text-sm">
            <thead className="bg-bg-alt text-muted">
              <tr>
                {[
                  "Received",
                  "Status",
                  "Name",
                  "Contact",
                  "Governorate",
                  "Education",
                  "Field",
                  "Skills",
                  "Why join",
                ].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-3 font-semibold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line align-top">
                  <td className="px-4 py-3 whitespace-nowrap text-muted">
                    {dateFmt.format(r.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusSelect id={r.id} value={r.reviewStatus} />
                  </td>
                  <td className="px-4 py-3 font-semibold">{r.fullName}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a
                      href={`tel:${r.phone}`}
                      className="block text-primary-text hover:underline"
                    >
                      {r.phone}
                    </a>
                    <a
                      href={`mailto:${r.email}`}
                      className="block text-primary-text hover:underline"
                    >
                      {r.email}
                    </a>
                  </td>
                  <td className="px-4 py-3">{r.governorate}</td>
                  <td className="px-4 py-3 text-muted">
                    <span className="block font-medium text-text">
                      {statusLabel[r.status]}
                    </span>
                    {r.status === "other"
                      ? r.background || "—"
                      : [
                          r.university,
                          r.faculty,
                          r.department,
                          r.status === "student"
                            ? yearLabel[r.academicYear ?? ""]
                            : `Class of ${r.graduationYear}`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                  </td>
                  <td className="px-4 py-3">{r.fieldOfInterest}</td>
                  <td className="px-4 py-3 text-muted">
                    {r.skills.join(", ")}
                  </td>
                  <td className="max-w-[320px] px-4 py-3 text-muted">
                    {r.motivation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center gap-3 text-sm">
          {page > 1 && (
            <Link
              href={href(page - 1)}
              className="font-semibold text-primary-text"
            >
              ← Newer
            </Link>
          )}
          <span className="text-muted">
            Page {page} of {pages}
          </span>
          {page < pages && (
            <Link
              href={href(page + 1)}
              className="font-semibold text-primary-text"
            >
              Older →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
