import type { Metadata } from "next";
import { adminMedia, dbReady } from "@/lib/admin/queries";
import { deleteMedia, saveMedia } from "@/lib/admin/actions";
import { uploadsEnabled } from "@/lib/admin/upload";
import {
  AdminForm,
  DeleteButton,
  ImageInput,
  Select,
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
import type { MediaPostRow } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Media" };

const kinds = [
  { value: "image", label: "Photo" },
  { value: "video", label: "Video" },
  { value: "text", label: "Text / news" },
];

const toLocalInput = (d: Date) =>
  new Date(d.getTime() + 2 * 3600_000).toISOString().slice(0, 16);

function Fields({ m, uploads }: { m?: MediaPostRow; uploads: boolean }) {
  return (
    <>
      {m && <input type="hidden" name="id" value={m.id} />}
      <Grid>
        <Select
          label="Type"
          name="kind"
          defaultValue={m?.kind ?? "image"}
          options={kinds}
        />
        <Text label="Title" name="title" defaultValue={m?.title} required />
      </Grid>
      <TextArea label="Text" name="body" defaultValue={m?.body} rows={4} />
      <ImageInput
        label="Photo (for photo posts)"
        name="mediaUrl"
        defaultValue={m?.kind === "image" ? m.mediaUrl : ""}
        uploads={uploads}
      />
      <Text
        label="Video link (for video posts)"
        name="videoUrl"
        type="url"
        defaultValue={m?.kind === "video" ? m.mediaUrl : ""}
        hint="YouTube or Vimeo link, or a direct .mp4 link."
      />
      <div className="flex flex-wrap items-end gap-6">
        <Text
          label="Date"
          name="publishedAt"
          type="datetime-local"
          defaultValue={m ? toLocalInput(m.publishedAt) : undefined}
        />
        <Toggle
          label="Show on site"
          name="published"
          defaultChecked={m?.published ?? true}
        />
      </div>
    </>
  );
}

export default async function MediaAdminPage() {
  if (!dbReady()) return <DbMissing />;
  const rows = await adminMedia();
  const uploads = uploadsEnabled();
  return (
    <>
      <PageHeader
        title="Media"
        text="Photos, videos and news for the Media page. The newest three also show on the home page."
      />
      <Panel title="New post">
        <AdminForm action={saveMedia} submitLabel="Publish" resetOnSuccess>
          <Fields uploads={uploads} />
        </AdminForm>
      </Panel>
      <div className="flex flex-col gap-3">
        {rows.length === 0 && <Empty>No posts yet.</Empty>}
        {rows.map((m) => (
          <ItemCard
            key={m.id}
            title={m.title}
            meta={m.kind}
            hidden={!m.published}
          >
            <AdminForm action={saveMedia}>
              <Fields m={m} uploads={uploads} />
            </AdminForm>
            <div className="mt-4 border-t border-line pt-4">
              <DeleteButton onDelete={deleteMedia.bind(null, m.id)} />
            </div>
          </ItemCard>
        ))}
      </div>
    </>
  );
}
