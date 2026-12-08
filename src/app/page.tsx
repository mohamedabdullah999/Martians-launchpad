import { brand, siteUrl } from "@/config/brand";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Programs } from "@/components/sections/Programs";
import { Internships } from "@/components/sections/Internships";
import { WhyUs } from "@/components/sections/WhyUs";
import { Partners } from "@/components/sections/Partners";
import { Faq } from "@/components/sections/Faq";
import { Apply } from "@/components/sections/Apply";
import { SpaceBackdrop } from "@/components/network/SpaceBackdrop";
import { CardGlow } from "@/components/ui/CardGlow";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: brand.name,
  slogan: brand.slogan,
  description: brand.description,
  url: siteUrl,
  areaServed: "EG",
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <CardGlow />
      <Header />
      {/* The network background continues from the application form to the end of the page */}
      <div className="relative">
        <SpaceBackdrop startId="apply" />
        <main id="main">
          <Hero />
          <HowItWorks />
          <Programs />
          <Internships />
          <WhyUs />
          <Partners />
          <Faq />
          <Apply />
        </main>
        <Footer />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
