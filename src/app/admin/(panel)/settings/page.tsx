import type { Metadata } from "next";
import { adminSettings, dbReady } from "@/lib/admin/queries";
import { saveSettings } from "@/lib/admin/actions";
import Link from "next/link";
import { AdminForm, Text } from "@/components/admin/forms";
import { DbMissing, Grid, PageHeader, Panel } from "@/components/admin/layout";

export const metadata: Metadata = { title: "Site settings" };

export default async function SettingsPage() {
  if (!dbReady()) return <DbMissing />;
  const s = await adminSettings();
  return (
    <>
      <PageHeader
        title="Site settings"
        text={
          <>
            Company name, contact details and social links used on every page.
            Page texts and sections are under{" "}
            <Link
              href="/admin/pages"
              className="font-semibold text-primary-text hover:underline"
            >
              Pages
            </Link>
            .
          </>
        }
      />
      <AdminForm
        action={saveSettings}
        submitLabel="Save settings"
        className="gap-6"
      >
        <Panel title="Company">
          <Grid>
            <Text
              label="Company name"
              name="companyName"
              defaultValue={s.companyName}
              required
            />
            <Text
              label="Tagline (footer)"
              name="tagline"
              defaultValue={s.tagline}
            />
            <Text
              label="Copyright year (footer)"
              name="copyrightYear"
              defaultValue={s.copyrightYear}
              hint="Empty = current year."
            />
          </Grid>
        </Panel>
        <Panel title="Contact">
          <Grid>
            <Text label="Phone" name="phone" defaultValue={s.phone} />
            <Text
              label="WhatsApp number"
              name="whatsapp"
              defaultValue={s.whatsapp}
              hint="With country code, e.g. 201012345678. Empty hides the button."
            />
            <Text label="Email" name="email" defaultValue={s.email} />
            <Text label="Address" name="address" defaultValue={s.address} />
          </Grid>
        </Panel>
        <Panel title="Social links">
          <p className="-mt-2 text-sm text-muted">
            Full links. Empty ones are hidden.
          </p>
          <Grid>
            <Text
              label="Facebook"
              name="facebook"
              defaultValue={s.facebook}
              type="url"
              placeholder="https://facebook.com/…"
            />
            <Text
              label="Instagram"
              name="instagram"
              defaultValue={s.instagram}
              type="url"
              placeholder="https://instagram.com/…"
            />
            <Text
              label="LinkedIn"
              name="linkedin"
              defaultValue={s.linkedin}
              type="url"
              placeholder="https://linkedin.com/company/…"
            />
            <Text
              label="TikTok"
              name="tiktok"
              defaultValue={s.tiktok}
              type="url"
              placeholder="https://tiktok.com/@…"
            />
            <Text
              label="YouTube"
              name="youtube"
              defaultValue={s.youtube}
              type="url"
              placeholder="https://youtube.com/@…"
            />
          </Grid>
        </Panel>
      </AdminForm>
    </>
  );
}
