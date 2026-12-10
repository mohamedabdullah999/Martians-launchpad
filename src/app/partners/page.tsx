import type { Metadata } from "next";
import { getPartners, getSiteSettings } from "@/lib/content/queries";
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
  const [partners, site] = await Promise.all([getPartners(), getSiteSettings()]);
  return (
    <MartiansShell>
      <PageHero eyebrow="Partners" title="Companies we work with" />
      <Container className="flex flex-col gap-10 pb-28">
        <PartnerGrid partners={partners} detailed />
        <a href={`mailto:${site.email}?subject=Partnership`} className={cn(buttonStyles.ghost, buttonStyles.sizeMd, "self-start")}>
          Become a partner
        </a>
      </Container>
    </MartiansShell>
  );
}
