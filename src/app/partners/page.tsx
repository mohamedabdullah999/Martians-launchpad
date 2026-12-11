import type { Metadata } from "next";
import {
  getPartners,
  getSection,
  getSiteSettings,
} from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { PageHero } from "@/components/martians/PageHero";
import { PartnerGrid } from "@/components/martians/sections";
import { buttonStyles, cn, Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Partners",
  description: "Companies Martians works with.",
  alternates: { canonical: "/partners" },
};

export default async function PartnersPage() {
  const [partners, site, pages, sec] = await Promise.all([
    getPartners(),
    getSiteSettings(),
    getSection("martians.pages"),
    getSection("martians.partners"),
  ]);
  return (
    <MartiansShell>
      <PageHero eyebrow={sec.eyebrow} title={pages.partnersTitle} />
      <Container className="flex flex-col gap-10 pb-28">
        <PartnerGrid partners={partners} detailed emptyText={sec.emptyText} />
        {sec.showBecome && (
          <a
            href={`mailto:${site.email}?subject=Partnership`}
            className={cn(
              buttonStyles.ghost,
              buttonStyles.sizeMd,
              "self-start",
            )}
          >
            {sec.becomeLabel}
          </a>
        )}
      </Container>
    </MartiansShell>
  );
}
