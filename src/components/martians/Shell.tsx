import type { ReactNode } from "react";
import {
  getSection,
  getServices,
  getSiteSettings,
  getSolutions,
} from "@/lib/content/queries";
import {
  Header,
  type MenuColumn,
  type MenuItem,
} from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SpaceBackdrop } from "@/components/network/SpaceBackdrop";
import { SiteBackdrop } from "@/components/network/SiteBackdrop";
import { SkipLink } from "@/components/ui/SkipLink";
import type { Service, Solution } from "@/lib/content/types";
import { martiansCta, martiansNav } from "./nav";

/** Services menu: up to three services (home-page ones first), each a column. */
function serviceColumns(services: Service[]): MenuColumn[] {
  const ordered = [
    ...services.filter((s) => s.featured),
    ...services.filter((s) => !s.featured),
  ];
  return ordered.slice(0, 3).map((s) => ({
    tag: "Service",
    title: s.title,
    text: s.summary,
    href: `/services/${s.slug}`,
    cta: `Explore ${s.title}`,
    art: s.imageUrl
      ? { kind: "image", src: s.imageUrl }
      : { kind: "icon", name: s.icon },
  }));
}

/** Solutions menu: one column per solution; Launchpad lists its main parts. */
function solutionColumns(solutions: Solution[]): MenuColumn[] {
  return solutions.slice(0, 3).map((s) => {
    const live = s.status === "live";
    const launchpad = s.slug === "launchpad";
    return {
      tag: live ? "Live" : "Coming soon",
      title: s.name,
      text: s.tagline || s.summary,
      href: live ? `/solutions/${s.slug}` : "/solutions",
      cta: live ? `Explore ${s.name}` : "See all solutions",
      art: launchpad ? { kind: "launchpad" } : { kind: "bot" },
      links: launchpad
        ? [
            { label: "How it works", href: "/solutions/launchpad#how" },
            {
              label: "Learning programs",
              href: "/solutions/launchpad#programs",
            },
            { label: "Internships", href: "/solutions/launchpad#internships" },
            { label: "Apply", href: "/solutions/launchpad#apply" },
          ]
        : undefined,
    };
  });
}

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
  const [site, header, about, contact, services, solutions] = await Promise.all(
    [
      getSiteSettings(),
      getSection("martians.header"),
      getSection("martians.about"),
      getSection("martians.contact"),
      getServices(),
      getSolutions(),
    ],
  );
  // Menu: fixed destinations, labels and visibility from Dashboard → Pages.
  const links = martiansNav
    .map((l, i) => ({
      ...l,
      label: header.links[i]?.label || l.label,
      visible: header.links[i]?.visible !== false,
    }))
    .filter((l) => l.visible)
    .map(({ label, href }) => ({ label, href }));

  const menu: MenuItem[] = links.map((l) => {
    if (l.href === "/services" && services.length > 0) {
      return {
        ...l,
        columns: serviceColumns(services),
        more: { label: "All services", href: "/services" },
      };
    }
    if (l.href === "/solutions" && solutions.length > 0) {
      return {
        ...l,
        columns: solutionColumns(solutions),
        more: { label: "All solutions", href: "/solutions" },
      };
    }
    return l;
  });

  const cta = contact.visible
    ? { label: header.ctaLabel || martiansCta.label, href: martiansCta.href }
    : {
        label: header.ctaLabel || martiansCta.label,
        href: `mailto:${site.email}`,
      };
  const announcement =
    header.showAnnouncement && header.announcement
      ? {
          text: header.announcement,
          linkLabel: header.announcementLink,
          href: header.announcementHref || "/solutions/launchpad",
        }
      : null;

  return (
    <>
      <SkipLink />
      <SiteBackdrop />
      <Header
        name={site.companyName}
        links={menu}
        cta={cta}
        announcement={announcement}
      />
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
