import type { Metadata } from "next";
import { adminPartners, dbReady } from "@/lib/admin/queries";
import { deletePartner, savePartner } from "@/lib/admin/actions";
import { uploadsEnabled } from "@/lib/admin/upload";
import {
  AdminForm,
  DeleteButton,
  ImageInput,
  Text,
  TextArea,
  Toggle,
} from "@/components/admin/forms";
import {
  DbMissing,
  Empty,
  Grid,
  ItemCard,
  PageHeader,
  Panel,
} from "@/components/admin/layout";
import type { PartnerRow } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Partners" };

function Fields({ p, uploads }: { p?: PartnerRow; uploads: boolean }) {
  return (
    <>
      {p && <input type="hidden" name="id" value={p.id} />}
      <Grid>
        <Text
          label="Company name"
          name="name"
          defaultValue={p?.name}
          required
        />
        <Text
          label="Website"
          name="websiteUrl"
          type="url"
          defaultValue={p?.websiteUrl}
          placeholder="https://…"
        />
      </Grid>
      <Text
        label="Page address"
        name="slug"
        defaultValue={p?.slug}
        hint="The page opens at /partners/<address>. Leave empty to make one from the name."
      />
      <ImageInput
        label="Logo"
        name="logoUrl"
        defaultValue={p?.logoUrl}
        uploads={uploads}
      />
      <TextArea
        label="Short description"
        name="description"
        defaultValue={p?.description}
        rows={2}
      />
      <TextArea
        label="Full details (the partner's own page)"
        name="details"
        defaultValue={p?.details}
        rows={6}
        hint="Blank lines start a new paragraph."
      />
      <div className="flex flex-wrap items-end gap-6">
        <div className="w-32">
          <Text
            label="Order"
            name="sort"
            type="number"
            defaultValue={p?.sort ?? 0}
          />
        </div>
        <Toggle
          label="Show on site"
          name="published"
          defaultChecked={p?.published ?? true}
        />
        <Toggle
          label="Show on home page"
          name="featured"
          defaultChecked={p?.featured ?? true}
        />
      </div>
    </>
  );
}

export default async function PartnersPage() {
  if (!dbReady()) return <DbMissing />;
  const rows = await adminPartners();
  const uploads = uploadsEnabled();
  return (
    <>
      <PageHeader
        title="Partners"
        text="Partner companies. Each has its own page; choose which ones also appear on the home page."
      />
      <div className="flex flex-col gap-3">
        {rows.length === 0 && (
          <Empty>
            No partners yet. The site shows a short “coming soon” note until you
            add one.
          </Empty>
        )}
        {rows.map((p) => (
          <ItemCard
            key={p.id}
            title={p.name}
            meta={`/partners/${p.slug}${p.published && p.featured ? " · on home page" : ""}`}
            hidden={!p.published}
          >
            <AdminForm action={savePartner}>
              <Fields p={p} uploads={uploads} />
            </AdminForm>
            <div className="mt-4 border-t border-line pt-4">
              <DeleteButton onDelete={deletePartner.bind(null, p.id)} />
            </div>
          </ItemCard>
        ))}
      </div>
      <Panel title="Add a partner">
        <AdminForm
          action={savePartner}
          submitLabel="Add partner"
          resetOnSuccess
        >
          <Fields uploads={uploads} />
        </AdminForm>
      </Panel>
    </>
  );
}
