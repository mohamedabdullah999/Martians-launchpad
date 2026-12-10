import type { Metadata } from "next";
import { getSolutions } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { SolutionsGrid } from "@/components/martians/sections";
import { PageHero } from "@/components/martians/PageHero";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Products and programs run by Martians, each with its own page.",
  alternates: { canonical: "/solutions" },
};

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  return (
    <MartiansShell>
      <PageHero eyebrow="Solutions" title="Products we run under the Martians name" />
      <SolutionsGrid solutions={solutions} heading={false} />
    </MartiansShell>
  );
}
