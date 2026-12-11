import type { Metadata } from "next";
import Link from "next/link";
import {
  adminSolutions,
  applicationCounts,
  dbReady,
} from "@/lib/admin/queries";
import { saveSolution } from "@/lib/admin/actions";
import { uploadsEnabled } from "@/lib/admin/upload";
import { AdminForm } from "@/components/admin/forms";
import { DbMissing, PageHeader, Panel } from "@/components/admin/layout";
import { SolutionFields } from "./SolutionFields";

export const metadata: Metadata = { title: "Solutions" };

export default async function SolutionsAdmin() {
  if (!dbReady()) return <DbMissing />;
  const [rows, counts] = await Promise.all([
    adminSolutions(),
    applicationCounts(),
  ]);
  return (
    <>
      <PageHeader
        title="Solutions"
        text="Each solution is a page of the Martians site. Open one to edit its page and see its applications."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {rows.map((s) => {
          const n = counts
            .filter((c) => c.slug === s.slug)
            .reduce((a, c) => a + c.n, 0);
          return (
            <li key={s.id}>
              <Link
                href={`/admin/solutions/${s.slug}`}
                className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-xl font-bold">
                    {s.name}
                  </span>
                  <span className="rounded-full bg-chip px-2.5 py-1 text-xs font-semibold text-chip-text">
                    {!s.published
                      ? "Hidden"
                      : s.status === "live"
                        ? "Live"
                        : "Coming soon"}
                  </span>
                </span>
                <span className="font-mono text-sm text-muted">
                  /solutions/{s.slug}
                </span>
                <span className="text-sm">{n} applications</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Panel title="Add a solution">
        <p className="-mt-2 text-sm text-muted">
          New solutions get a ready page with a hero, features and FAQ. A custom
          design like Launchpad&apos;s is built in code.
        </p>
        <AdminForm action={saveSolution} submitLabel="Create solution">
          <SolutionFields uploads={uploadsEnabled()} />
        </AdminForm>
      </Panel>
    </>
  );
}
