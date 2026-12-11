import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminSection, dbReady } from "@/lib/admin/queries";
import { resetSection } from "@/lib/admin/actions";
import { isSectionKey, pages, sectionDefs } from "@/lib/content/sections";
import { DeleteButton } from "@/components/admin/forms";
import { DbMissing, PageHeader } from "@/components/admin/layout";
import { SectionEditor } from "@/components/admin/SectionEditor";

export const metadata: Metadata = { title: "Edit section" };

export default async function SectionPage({
  params,
}: PageProps<"/admin/pages/[key]">) {
  if (!dbReady()) return <DbMissing />;
  const { key } = await params;
  if (!isSectionKey(key)) notFound();
  const def = sectionDefs[key];
  const { value, saved } = await adminSection(key);
  const page = pages[def.page];

  return (
    <>
      <Link
        href="/admin/pages"
        className="text-sm font-semibold text-primary-text hover:underline"
      >
        ← Pages
      </Link>
      <PageHeader
        title={`${def.label}`}
        text={
          <>
            {page.label}. {def.description ? `${def.description} ` : ""}
            <Link
              href={page.href}
              target="_blank"
              className="font-semibold text-primary-text hover:underline"
            >
              View page ↗
            </Link>
          </>
        }
      />
      {/* key: reload the editor with fresh values after a reset */}
      <SectionEditor
        key={saved ? "saved" : "default"}
        def={def}
        initial={value}
      />
      {saved && (
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm text-muted">
          <DeleteButton
            onDelete={resetSection.bind(null, key)}
            label="Reset to default text"
          />
          Puts back the original texts and shows the section again.
        </div>
      )}
    </>
  );
}
