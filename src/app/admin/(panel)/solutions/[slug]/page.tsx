import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  adminSolution,
  adminSolutionItems,
  dbReady,
} from "@/lib/admin/queries";
import {
  deleteSolution,
  deleteSolutionItem,
  saveSolution,
  saveSolutionItem,
} from "@/lib/admin/actions";
import { uploadsEnabled } from "@/lib/admin/upload";
import { kindsFor, type ItemKind } from "@/lib/content/solution-kinds";
import {
  AdminForm,
  DeleteButton,
  Text,
  TextArea,
  Toggle,
} from "@/components/admin/forms";
import {
  DbMissing,
  Empty,
  ItemCard,
  PageHeader,
  Panel,
} from "@/components/admin/layout";
import { buttonStyles, cn } from "@/components/ui/primitives";
import type { SolutionItemRow } from "@/lib/db/schema";
import { SolutionFields } from "../SolutionFields";

export const metadata: Metadata = { title: "Solution" };

function ItemFields({
  kind,
  item,
  solutionId,
  slug,
}: {
  kind: ItemKind;
  item?: SolutionItemRow;
  solutionId: string;
  slug: string;
}) {
  const data = (item?.data ?? {}) as Record<string, unknown>;
  return (
    <>
      <input type="hidden" name="kind" value={kind.kind} />
      <input type="hidden" name="solutionId" value={solutionId} />
      <input type="hidden" name="slug" value={slug} />
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="grid gap-4 md:grid-cols-2">
        {kind.fields.map((f) => {
          const value = Array.isArray(data[f.name])
            ? (data[f.name] as string[]).join(", ")
            : String(data[f.name] ?? "");
          return f.type === "textarea" ? (
            <div key={f.name} className="md:col-span-2">
              <TextArea
                label={f.label}
                name={f.name}
                defaultValue={value}
                hint={f.hint}
              />
            </div>
          ) : (
            <Text
              key={f.name}
              label={f.label}
              name={f.name}
              defaultValue={value}
              hint={f.hint}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap items-end gap-6">
        <div className="w-32">
          <Text
            label="Order"
            name="sort"
            type="number"
            defaultValue={item?.sort ?? 0}
          />
        </div>
        <Toggle
          label="Show on site"
          name="published"
          defaultChecked={item?.published ?? true}
        />
      </div>
    </>
  );
}

async function ItemList({
  kind,
  solutionId,
  slug,
}: {
  kind: ItemKind;
  solutionId: string;
  slug: string;
}) {
  const items = await adminSolutionItems(solutionId, kind.kind);
  return (
    <Panel title={kind.plural}>
      <div className="flex flex-col gap-3">
        {items.length === 0 && <Empty>None yet.</Empty>}
        {items.map((item) => (
          <ItemCard
            key={item.id}
            title={String(
              (item.data as Record<string, unknown>)[kind.titleField] ??
                "Untitled",
            )}
            meta={`#${item.sort}`}
            hidden={!item.published}
          >
            <AdminForm action={saveSolutionItem}>
              <ItemFields
                kind={kind}
                item={item}
                solutionId={solutionId}
                slug={slug}
              />
            </AdminForm>
            <div className="mt-4 border-t border-line pt-4">
              <DeleteButton
                onDelete={deleteSolutionItem.bind(null, item.id, slug)}
              />
            </div>
          </ItemCard>
        ))}
        <ItemCard title={`+ Add ${kind.label.toLowerCase()}`} editLabel="Open">
          <AdminForm action={saveSolutionItem} submitLabel="Add" resetOnSuccess>
            <ItemFields kind={kind} solutionId={solutionId} slug={slug} />
          </AdminForm>
        </ItemCard>
      </div>
    </Panel>
  );
}

export default async function SolutionAdmin({
  params,
}: PageProps<"/admin/solutions/[slug]">) {
  if (!dbReady()) return <DbMissing />;
  const { slug } = await params;
  const s = await adminSolution(slug);
  if (!s) notFound();

  return (
    <>
      <Link
        href="/admin/solutions"
        className="text-sm font-semibold text-primary-text hover:underline"
      >
        ← All solutions
      </Link>
      <PageHeader
        title={s.name}
        text={<span className="font-mono text-sm">/solutions/{s.slug}</span>}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/admin/solutions/${s.slug}/applications`}
              className={cn(buttonStyles.primary, buttonStyles.sizeSm)}
            >
              Applications
            </Link>
            <Link
              href={`/solutions/${s.slug}`}
              target="_blank"
              className={cn(buttonStyles.ghost, buttonStyles.sizeSm)}
            >
              View page ↗
            </Link>
          </div>
        }
      />
      <Panel title="Details">
        <AdminForm action={saveSolution}>
          <SolutionFields s={s} uploads={uploadsEnabled()} />
        </AdminForm>
      </Panel>
      {kindsFor(s.slug).map((k) => (
        <ItemList key={k.kind} kind={k} solutionId={s.id} slug={s.slug} />
      ))}
      {s.slug !== "launchpad" && (
        <Panel title="Danger zone">
          <p className="text-sm text-muted">
            Deleting removes the page and its lists. Applications stay in the
            database.
          </p>
          <div>
            <DeleteButton
              onDelete={deleteSolution.bind(null, s.id)}
              label="Delete solution"
            />
          </div>
        </Panel>
      )}
    </>
  );
}
