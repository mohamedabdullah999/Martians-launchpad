import {
  ImageInput,
  Select,
  Text,
  TextArea,
  Toggle,
} from "@/components/admin/forms";
import { Grid } from "@/components/admin/layout";
import type { SolutionRow } from "@/lib/db/schema";

export function SolutionFields({
  s,
  uploads,
}: {
  s?: SolutionRow;
  uploads: boolean;
}) {
  return (
    <>
      {s && <input type="hidden" name="id" value={s.id} />}
      <Grid>
        <Text label="Name" name="name" defaultValue={s?.name} required />
        <Text
          label="Page address"
          name="slug"
          defaultValue={s?.slug}
          required
          hint="The page opens at /solutions/<address>. Lowercase letters, numbers and dashes."
        />
        <Text label="Tagline" name="tagline" defaultValue={s?.tagline} />
        <Select
          label="Status"
          name="status"
          defaultValue={s?.status ?? "live"}
          options={[
            { value: "live", label: "Live (page open)" },
            { value: "soon", label: "Coming soon (card only)" },
          ]}
        />
      </Grid>
      <TextArea
        label="Short description"
        name="summary"
        defaultValue={s?.summary}
      />
      <ImageInput
        label="Logo"
        name="logoUrl"
        defaultValue={s?.logoUrl}
        uploads={uploads}
      />
      <div className="flex flex-wrap items-end gap-6">
        <div className="w-32">
          <Text
            label="Order"
            name="sort"
            type="number"
            defaultValue={s?.sort ?? 0}
          />
        </div>
        <Toggle
          label="Show on site"
          name="published"
          defaultChecked={s?.published ?? true}
        />
      </div>
    </>
  );
}
