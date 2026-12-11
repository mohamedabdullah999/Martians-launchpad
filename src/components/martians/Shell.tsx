import type { ReactNode } from "react";
import { getSection, getSiteSettings } from "@/lib/content/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CardGlow } from "@/components/ui/CardGlow";
import { SpaceBackdrop } from "@/components/network/SpaceBackdrop";
import { SiteBackdrop } from "@/components/network/SiteBackdrop";
import { SkipLink } from "@/components/ui/SkipLink";
import { martiansCta, martiansNav } from "./nav";

/** Page frame for the Martians parent site: header, footer, shared effects. */
/**
 * `starsFrom`: id of the first element of the starry bottom band. The home
 * page starts it at the contact section; other pages at the footer.
 */
export async function MartiansShell({
  children,
  starsFrom = "site-footer",
}: {
  children: ReactNode;
  starsFrom?: string;
}) {
  const [site, header, about, contact] = await Promise.all([
    getSiteSettings(),
    getSection("martians.header"),
    getSection("martians.about"),
    getSection("martians.contact"),
  ]);
  // Menu: fixed destinations, labels and visibility from Dashboard → Pages.
  const links = martiansNav
    .map((l, i) => ({
      ...l,
      label: header.links[i]?.label || l.label,
      visible: header.links[i]?.visible !== false,
    }))
    .filter((l) => l.visible)
    .map(({ label, href }) => ({ label, href }));
  const cta = contact.visible
    ? { label: header.ctaLabel || martiansCta.label, href: martiansCta.href }
    : {
        label: header.ctaLabel || martiansCta.label,
        href: `mailto:${site.email}`,
      };
  return (
    <>
      <SkipLink />
      <CardGlow />
      <SiteBackdrop />
      <Header name={site.companyName} links={links} cta={cta} />
      <div className="relative">
        <SpaceBackdrop startId={starsFrom} />
        <main id="main">{children}</main>
        <Footer
          name={site.companyName}
          tagline={<p>{site.tagline}</p>}
          links={[
            ...links,
            ...(about.visible
              ? [{ label: about.eyebrow || "About", href: "/#about" }]
              : []),
            ...(contact.visible
              ? [{ label: contact.eyebrow || "Contact", href: "/#contact" }]
              : []),
          ]}
        />
      </div>
    </>
  );
}
