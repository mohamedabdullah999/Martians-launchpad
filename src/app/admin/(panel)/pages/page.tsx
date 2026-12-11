import type { Metadata } from "next";
import Link from "next/link";
import { adminSectionStates, dbReady } from "@/lib/admin/queries";
import { pages, sectionDefs, type PageKey } from "@/lib/content/sections";
import { DbMissing, PageHeader, Panel } from "@/components/admin/layout";

export const metadata: Metadata = { title: "Pages" };

const managed: Record<PageKey, { label: string; href: string }[]> = {
  martians: [
    { label: "Services", href: "/admin/services" },
    { label: "Solutions", href: "/admin/solutions" },
    { label: "Partners", href: "/admin/partners" },
    { label: "Media", href: "/admin/media" },
    { label: "Contact details & social links", href: "/admin/settings" },
  ],
  launchpad: [
    { label: "Programs & FAQ", href: "/admin/solutions/launchpad" },
    { label: "Applications", href: "/admin/solutions/launchpad/applications" },
  ],
};

export default async function PagesAdmin() {
  if (!dbReady()) return <DbMissing />;
  const states = await adminSectionStates();
  const all = Object.values(sectionDefs);
  return (
    <>
      <PageHeader
        title="Pages"
        text="Every block of the Martians home page and the Launchpad page: its texts, its items, and whether it shows. Until you edit a block, it shows the default text."
      />
      {(Object.keys(pages) as PageKey[]).map((page) => (
        <Panel key={page} title={pages[page].label}>
          <div className="-mt-2 flex flex-wrap items-center gap-3 text-sm">
            <Link
              href={pages[page].href}
              target="_blank"
              className="font-semibold text-primary-text hover:underline"
            >
              View page ↗
            </Link>
            <span className="text-muted">Lists edited elsewhere:</span>
            {managed[page].map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="font-semibold text-primary-text hover:underline"
              >
                {m.label}
              </Link>
            ))}
          </div>
          <ul className="flex flex-col divide-y divide-line">
            {all
              .filter((d) => d.page === page)
              .map((d) => {
                const visible = states.get(d.key) ?? true;
                const edited = states.has(d.key);
                return (
                  <li key={d.key}>
                    <Link
                      href={`/admin/pages/${d.key}`}
                      className="flex min-h-14 items-center justify-between gap-4 py-3 hover:text-primary-text"
                    >
                      <span className="flex flex-col">
                        <span className="font-semibold">{d.label}</span>
                        {d.description && (
                          <span className="text-sm text-muted">
                            {d.description}
                          </span>
                        )}
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-xs font-semibold">
                        {!edited && (
                          <span className="rounded-full border border-line-strong px-2.5 py-1 text-muted">
                            Default
                          </span>
                        )}
                        <span
                          className={
                            visible
                              ? "rounded-full bg-success/15 px-2.5 py-1 text-success"
                              : "rounded-full bg-error/10 px-2.5 py-1 text-error"
                          }
                        >
                          {visible ? "Shown" : "Hidden"}
                        </span>
                        <span className="text-primary-text">Edit →</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </Panel>
      ))}
    </>
  );
}
