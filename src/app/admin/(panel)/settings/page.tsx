import type { Metadata } from "next";
import { adminSettings, dbReady } from "@/lib/admin/queries";
import { saveSettings } from "@/lib/admin/actions";
import { AdminForm, Text, TextArea } from "@/components/admin/forms";
import { DbMissing, Grid, PageHeader, Panel } from "@/components/admin/layout";

export const metadata: Metadata = { title: "Site settings" };

export default async function SettingsPage() {
  if (!dbReady()) return <DbMissing />;
  const s = await adminSettings();
  return (
    <>
      <PageHeader title="Site settings" text="Texts and contact details used across the Martians site and every solution page." />
      <AdminForm action={saveSettings} submitLabel="Save settings" className="gap-6">
        <Panel title="Company">
          <Grid>
            <Text label="Company name" name="companyName" defaultValue={s.companyName} required />
            <Text label="Tagline (footer)" name="tagline" defaultValue={s.tagline} />
          </Grid>
        </Panel>
        <Panel title="Home page hero">
          <Text label="Small label above the title" name="heroEyebrow" defaultValue={s.heroEyebrow} />
          <Grid>
            <Text label="Title, first line" name="heroTitle" defaultValue={s.heroTitle} />
            <Text label="Title, highlighted line (orange)" name="heroHighlight" defaultValue={s.heroHighlight} />
          </Grid>
          <TextArea label="Intro text" name="heroText" defaultValue={s.heroText} />
        </Panel>
        <Panel title="About">
          <Text label="About title" name="aboutTitle" defaultValue={s.aboutTitle} />
          <TextArea label="About text" name="aboutText" defaultValue={s.aboutText} rows={5} />
        </Panel>
        <Panel title="Contact">
          <Grid>
            <Text label="Contact title" name="contactTitle" defaultValue={s.contactTitle} />
            <Text label="Contact text" name="contactText" defaultValue={s.contactText} />
            <Text label="Phone" name="phone" defaultValue={s.phone} />
            <Text label="WhatsApp number" name="whatsapp" defaultValue={s.whatsapp} hint="With country code, e.g. 201012345678. Empty hides the button." />
            <Text label="Email" name="email" defaultValue={s.email} />
            <Text label="Address" name="address" defaultValue={s.address} />
          </Grid>
        </Panel>
        <Panel title="Social links">
          <p className="-mt-2 text-sm text-muted">Full links. Empty ones are hidden.</p>
          <Grid>
            <Text label="Facebook" name="facebook" defaultValue={s.facebook} type="url" placeholder="https://facebook.com/…" />
            <Text label="Instagram" name="instagram" defaultValue={s.instagram} type="url" placeholder="https://instagram.com/…" />
            <Text label="LinkedIn" name="linkedin" defaultValue={s.linkedin} type="url" placeholder="https://linkedin.com/company/…" />
            <Text label="TikTok" name="tiktok" defaultValue={s.tiktok} type="url" placeholder="https://tiktok.com/@…" />
            <Text label="YouTube" name="youtube" defaultValue={s.youtube} type="url" placeholder="https://youtube.com/@…" />
          </Grid>
        </Panel>
      </AdminForm>
    </>
  );
}
