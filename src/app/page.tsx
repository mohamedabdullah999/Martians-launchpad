import { siteUrl } from "@/config/brand";
import { getMediaPosts, getPartners, getServices, getSiteSettings, getSolutions } from "@/lib/content/queries";
import { MartiansShell } from "@/components/martians/Shell";
import {
  About,
  Contact,
  MartiansHero,
  MediaHighlights,
  PartnersSection,
  Services,
  SolutionsGrid,
} from "@/components/martians/sections";

export default async function Home() {
  const [site, services, solutions, partners, media] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getSolutions(),
    getPartners(),
    getMediaPosts(3),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.companyName,
    description: site.heroText,
    url: siteUrl,
    areaServed: "EG",
  };

  return (
    <MartiansShell starsFrom="contact">
      <MartiansHero site={site} solutions={solutions} />
      <About site={site} />
      <Services services={services} />
      <SolutionsGrid solutions={solutions} />
      <PartnersSection partners={partners} email={site.email} />
      <MediaHighlights posts={media} />
      <Contact site={site} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </MartiansShell>
  );
}
