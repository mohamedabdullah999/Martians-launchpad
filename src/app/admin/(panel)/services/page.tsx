import type { Metadata } from "next";
import { adminServices, dbReady } from "@/lib/admin/queries";
import { deleteService, saveService } from "@/lib/admin/actions";
import { AdminForm, DeleteButton, Select, Text, TextArea, Toggle } from "@/components/admin/forms";
import { DbMissing, Empty, Grid, ItemCard, PageHeader, Panel } from "@/components/admin/layout";
import { iconNames } from "@/components/ui/Icon";
import type { ServiceRow } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Services" };

const iconOptions = iconNames.map((n) => ({ value: n, label: n }));

function Fields({ s }: { s?: ServiceRow }) {
  return (
    <>
      {s && <input type="hidden" name="id" value={s.id} />}
      <Grid>
        <Text label="Title" name="title" defaultValue={s?.title} required />
        <Select label="Icon" name="icon" defaultValue={s?.icon ?? "code"} options={iconOptions} />
      </Grid>
      <TextArea label="Short description" name="summary" defaultValue={s?.summary} />
      <div className="flex flex-wrap items-end gap-6">
        <div className="w-32">
          <Text label="Order" name="sort" type="number" defaultValue={s?.sort ?? 0} />
        </div>
        <Toggle label="Show on site" name="published" defaultChecked={s?.published ?? true} />
      </div>
    </>
  );
}

export default async function ServicesPage() {
  if (!dbReady()) return <DbMissing />;
  const rows = await adminServices();
  return (
    <>
      <PageHeader title="Services" text="What Martians does for companies. Lower order numbers show first." />
      <div className="flex flex-col gap-3">
        {rows.length === 0 && <Empty>No services yet.</Empty>}
        {rows.map((s) => (
          <ItemCard key={s.id} title={s.title} meta={`#${s.sort}`} hidden={!s.published}>
            <AdminForm action={saveService}>
              <Fields s={s} />
            </AdminForm>
            <div className="mt-4 border-t border-line pt-4">
              <DeleteButton onDelete={deleteService.bind(null, s.id)} />
            </div>
          </ItemCard>
        ))}
      </div>
      <Panel title="Add a service">
        <AdminForm action={saveService} submitLabel="Add service" resetOnSuccess>
          <Fields />
        </AdminForm>
      </Panel>
    </>
  );
}
