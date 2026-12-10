import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/brand";
import { getSolutions } from "@/lib/content/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const solutions = await getSolutions();
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/solutions`, changeFrequency: "monthly", priority: 0.7 },
    ...solutions
      .filter((s) => s.status === "live")
      .map((s) => ({ url: `${siteUrl}/solutions/${s.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${siteUrl}/media`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
