import Link from "next/link";
import {
  adminMedia,
  adminPartners,
  adminServices,
  adminSolutions,
  applicationCounts,
  dbReady,
} from "@/lib/admin/queries";
import { DbMissing, PageHeader, Panel } from "@/components/admin/layout";

export default async function Overview() {
  if (!dbReady()) return <DbMissing />;
  const [solutions, services, partners, media, counts] = await Promise.all([
    adminSolutions(),
    adminServices(),
    adminPartners(),
    adminMedia(),
    applicationCounts(),
  ]);
  const total = (slug: string, status?: string) =>
    counts
      .filter((c) => c.slug === slug && (!status || c.status === status))
      .reduce((a, c) => a + c.n, 0);

  const tiles = [
    { label: "Solutions", value: solutions.length, href: "/admin/solutions" },
    { label: "Services", value: services.length, href: "/admin/services" },
    { label: "Partners", value: partners.length, href: "/admin/partners" },
    { label: "Media posts", value: media.length, href: "/admin/media" },
  ];

  return (
    <>
      <PageHeader
        title="Overview"
        text="Everything on the Martians site, and the applications each solution received."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="block text-sm text-muted">{t.label}</span>
            <span className="font-display text-4xl font-bold">{t.value}</span>
          </Link>
        ))}
      </div>
      <Panel title="Applications by solution">
        <ul className="flex flex-col divide-y divide-line">
          {solutions.map((s) => (
            <li
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <span className="font-semibold">{s.name}</span>
              <span className="flex items-center gap-4 text-sm">
                <span>
                  <strong className="text-lg">{total(s.slug)}</strong> total
                </span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 font-semibold">
                  {total(s.slug, "new")} new
                </span>
                <Link
                  href={`/admin/solutions/${s.slug}/applications`}
                  className="font-semibold text-primary-text hover:underline"
                >
                  Open →
                </Link>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
