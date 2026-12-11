import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/content/queries";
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
  const site = await getSiteSettings();
  return (
    <>
      <SkipLink />
      <CardGlow />
      <SiteBackdrop />
      <Header name={site.companyName} links={martiansNav} cta={martiansCta} />
      <div className="relative">
        <SpaceBackdrop startId={starsFrom} />
        <main id="main">{children}</main>
        <Footer
          name={site.companyName}
          tagline={<p>{site.tagline}</p>}
          links={[
            ...martiansNav,
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/#contact" },
          ]}
        />
      </div>
    </>
  );
}
