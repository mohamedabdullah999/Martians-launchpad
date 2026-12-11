import type { Metadata } from "next";
import { launchpad, siteUrl } from "@/config/brand";
import { nav } from "@/content/launchpad";
import { getLaunchpadFaqs, getLaunchpadPrograms, getSiteSettings, getSolution } from "@/lib/content/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/launchpad/Hero";
import { HowItWorks } from "@/components/launchpad/HowItWorks";
import { Programs } from "@/components/launchpad/Programs";
import { Internships } from "@/components/launchpad/Internships";
import { WhyUs } from "@/components/launchpad/WhyUs";
import { Faq } from "@/components/launchpad/Faq";
import { Apply } from "@/components/launchpad/Apply";
import { SpaceBackdrop } from "@/components/network/SpaceBackdrop";
import { SiteBackdrop } from "@/components/network/SiteBackdrop";
import { CardGlow } from "@/components/ui/CardGlow";
import { SkipLink } from "@/components/ui/SkipLink";

export async function generateMetadata(): Promise<Metadata> {
  const solution = await getSolution(launchpad.slug);
  const title = `${solution?.name ?? launchpad.name} | ${solution?.tagline || launchpad.slogan}`;
  const description = solution?.summary || launchpad.description;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: launchpad.href },
    openGraph: { title, description, url: launchpad.href },
  };
}

export default async function LaunchpadPage() {
  const [programs, faqs, site] = await Promise.all([getLaunchpadPrograms(), getLaunchpadFaqs(), getSiteSettings()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: launchpad.name,
    slogan: launchpad.slogan,
    description: launchpad.description,
    url: `${siteUrl}${launchpad.href}`,
    parentOrganization: { "@type": "Organization", name: site.companyName, url: siteUrl },
    areaServed: "EG",
  };

  return (
    <>
      <SkipLink />
      <CardGlow />
      <SiteBackdrop />
      <Header name={launchpad.name} homeHref={launchpad.href} links={[...nav]} cta={{ label: "Apply now", href: "#apply" }} />
      {/* The network background continues from the application form to the end of the page */}
      <div className="relative">
        <SpaceBackdrop startId="apply" />
        <main id="main">
          <Hero />
          <HowItWorks />
          <Programs programs={programs} />
          <Internships />
          <WhyUs />
          <Faq faqs={faqs} />
          <Apply fields={programs.map((p) => p.name)} contact={`${site.phone} or ${site.email}`} />
        </main>
        <Footer
          name={launchpad.name}
          tagline={
            <>
              <p className="font-display text-[22px] text-white">
                From Learn to <span className="text-accent">Earn</span>
              </p>
              <p className="mt-2">A solution by {site.companyName}. Courses, career preparation and real project experience.</p>
            </>
          }
          links={[...nav.slice(1), { label: "Apply", href: "#apply" }, { label: `${site.companyName} home`, href: "/" }]}
        />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
