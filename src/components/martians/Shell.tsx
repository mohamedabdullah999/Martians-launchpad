import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/content/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CardGlow } from "@/components/ui/CardGlow";
import { SkipLink } from "@/components/ui/SkipLink";
import { martiansCta, martiansNav } from "./nav";

/** Page frame for the Martians parent site: header, footer, shared effects. */
export async function MartiansShell({ children }: { children: ReactNode }) {
  const site = await getSiteSettings();
  return (
    <>
      <SkipLink />
      <CardGlow />
      <Header name={site.companyName} links={martiansNav} cta={martiansCta} />
      <main id="main">{children}</main>
      <Footer
        name={site.companyName}
        tagline={<p>{site.tagline}</p>}
        links={[...martiansNav, { label: "About", href: "/#about" }, { label: "Contact", href: "/#contact" }]}
      />
    </>
  );
}
