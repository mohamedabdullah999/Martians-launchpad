import type { Metadata } from "next";
import { getServices } from "@/lib/content/queries";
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
  const services = await getServices();
  return (
    <MartiansShell>
      <PageHero eyebrow="Services" title="What we do for companies" />
      <Container className="pb-28">
        <ServiceCards services={services} />
      </Container>
    </MartiansShell>
  );
}
