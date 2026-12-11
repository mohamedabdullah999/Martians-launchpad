import { siteUrl } from "@/config/brand";
import {
  getMediaPosts,
  getPartners,
  getSections,
  getServices,
  getSiteSettings,
  getSolutions,
} from "@/lib/content/queries";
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
  const [site, services, solutions, partners, media, sec] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getSolutions(),
    getPartners(),
    getMediaPosts(3),
    getSections([
      "martians.hero",
      "martians.about",
      "martians.services",
      "martians.solutions",
      "martians.partners",
      "martians.media",
      "martians.contact",
    ]),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.companyName,
    description: sec["martians.hero"].text,
    url: siteUrl,
    areaServed: "EG",
  };

  return (
    <MartiansShell
      starsFrom={sec["martians.contact"].visible ? "contact" : "site-footer"}
    >
      <MartiansHero s={sec["martians.hero"]} />
      <About s={sec["martians.about"]} />
      <Services services={services} s={sec["martians.services"]} />
      <SolutionsGrid solutions={solutions} s={sec["martians.solutions"]} />
      <PartnersSection
        partners={partners}
        email={site.email}
        s={sec["martians.partners"]}
      />
      <MediaHighlights posts={media} s={sec["martians.media"]} />
      <Contact site={site} s={sec["martians.contact"]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </MartiansShell>
  );
}
