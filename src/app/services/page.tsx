import type { Metadata } from "next";
import { getSection, getServices } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { PageHero } from "@/components/martians/PageHero";
import { ServiceCards } from "@/components/martians/sections";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Services",
  description: "What Martians builds and runs for companies.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [services, pages, sec] = await Promise.all([
    getServices(),
    getSection("martians.pages"),
    getSection("martians.services"),
  ]);
  return (
    <MartiansShell>
      <PageHero eyebrow={sec.eyebrow} title={pages.servicesTitle} />
      <Container className="pb-28">
        <ServiceCards services={services} />
      </Container>
    </MartiansShell>
  );
}
