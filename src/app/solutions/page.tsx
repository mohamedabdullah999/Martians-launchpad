import type { Metadata } from "next";
import { getSection, getSolutions } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import { SolutionsGrid } from "@/components/martians/sections";
import { PageHero } from "@/components/martians/PageHero";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Products and programs run by Martians, each with its own page.",
  alternates: { canonical: "/solutions" },
};

export default async function SolutionsPage() {
  const [solutions, pages, sec] = await Promise.all([
    getSolutions(),
    getSection("martians.pages"),
    getSection("martians.solutions"),
  ]);
  return (
    <MartiansShell>
      <PageHero eyebrow={sec.eyebrow} title={pages.solutionsTitle} />
      <SolutionsGrid solutions={solutions} />
    </MartiansShell>
  );
}
