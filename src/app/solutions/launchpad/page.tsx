import type { Metadata } from "next";
import { launchpad, siteUrl } from "@/config/brand";
import { nav } from "@/content/launchpad";
import {
  getLaunchpadFaqs,
  getLaunchpadPrograms,
  getSections,
  getSiteSettings,
  getSolution,
} from "@/lib/content/queries";
import { Header, type MenuItem } from "@/components/layout/Header";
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
  const [programs, faqs, site, sec] = await Promise.all([
    getLaunchpadPrograms(),
    getLaunchpadFaqs(),
    getSiteSettings(),
    getSections([
      "launchpad.hero",
      "launchpad.how",
      "launchpad.programs",
      "launchpad.internships",
      "launchpad.why",
      "launchpad.faq",
      "launchpad.apply",
      "launchpad.footer",
      "launchpad.header",
    ]),
  ]);
  // Menu links only for sections that are shown.
  const hidden = new Set(
    [
      !sec["launchpad.how"].visible && "#how",
      !sec["launchpad.programs"].visible && "#programs",
      !sec["launchpad.internships"].visible && "#internships",
      (!sec["launchpad.faq"].visible || faqs.length === 0) && "#faq",
    ].filter(Boolean),
  );
  const head = sec["launchpad.header"];
  const links = nav
    .map((l, i) => ({
      ...l,
      label: head.links[i]?.label || l.label,
      visible: head.links[i]?.visible !== false,
    }))
    .filter((l) => l.visible && !hidden.has(l.href))
    .map(({ label, href }) => ({ label, href }));
  const applyOpen = sec["launchpad.apply"].visible;

  // Programs open a mega menu: up to three programs, each a column.
  const menu: MenuItem[] = links.map((l) =>
    l.href === "#programs" && programs.length > 0
      ? {
          ...l,
          columns: programs.slice(0, 3).map((p, i) => ({
            tag: p.level,
            title: p.name,
            text: p.description,
            href: "#programs",
            cta: "See the program",
            art: {
              kind: "bot" as const,
              stage: ((i % 4) + 1) as 1 | 2 | 3 | 4,
            },
          })),
          more: { label: "All programs", href: "#programs" },
        }
      : l,
  );
  const announcement =
    head.showAnnouncement && head.announcement && applyOpen
      ? {
          text: head.announcement,
          linkLabel: head.announcementLink,
          href: head.announcementHref || "#apply",
        }
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: launchpad.name,
    slogan: launchpad.slogan,
    description: launchpad.description,
    url: `${siteUrl}${launchpad.href}`,
    parentOrganization: {
      "@type": "Organization",
      name: site.companyName,
      url: siteUrl,
    },
    areaServed: "EG",
  };

  return (
    <>
      <SkipLink />
      <SiteBackdrop />
      <Header
        name={launchpad.name}
        homeHref={launchpad.href}
        links={menu}
        announcement={announcement}
        cta={
          applyOpen
            ? { label: head.applyLabel || "Apply now", href: "#apply" }
            : { label: "Contact us", href: "/#contact" }
        }
      />
      {/* The network background continues from the application form to the end of the page */}
      <div className="relative">
        <SpaceBackdrop startId={applyOpen ? "apply" : "site-footer"} />
        <main id="main">
          <Hero
            s={sec["launchpad.hero"]}
            programNames={programs.map((p) => p.name)}
          />
          <HowItWorks s={sec["launchpad.how"]} />
          <Programs programs={programs} s={sec["launchpad.programs"]} />
          <Internships s={sec["launchpad.internships"]} />
          <WhyUs s={sec["launchpad.why"]} />
          {sec["launchpad.faq"].visible && (
            <Faq
              faqs={faqs}
              title={sec["launchpad.faq"].title}
              ctaPrefix={sec["launchpad.faq"].ctaPrefix}
              ctaLabel={sec["launchpad.faq"].ctaLabel}
              ctaHref={applyOpen ? "#apply" : "/#contact"}
            />
          )}
          <Apply
            fields={programs.map((p) => p.name)}
            contact={`${site.phone} or ${site.email}`}
            s={sec["launchpad.apply"]}
          />
        </main>
        <Footer
          name={launchpad.name}
          tagline={
            <>
              {sec["launchpad.footer"].slogan && (
                <p className="font-serif text-[22px] text-white">
                  {sec["launchpad.footer"].slogan}
                </p>
              )}
              {sec["launchpad.footer"].text && (
                <p className="mt-2">{sec["launchpad.footer"].text}</p>
              )}
            </>
          }
          links={[
            ...links.filter((l) => l.href !== "/"),
            ...(applyOpen
              ? [{ label: head.applyLabel || "Apply", href: "#apply" }]
              : []),
            { label: `${site.companyName} home`, href: "/" },
          ]}
        />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
