import Link from "next/link";
import { cacheLife } from "next/cache";
import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/content/queries";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";
import type { NavLink } from "./Header";

const socialIcons: Record<string, ReactNode> = {
  facebook: (
    <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.5M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  tiktok: <path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4 5 4" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
};

const socialKeys = [
  "facebook",
  "instagram",
  "linkedin",
  "tiktok",
  "youtube",
] as const;

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Shared footer. Contact details and social links come from the admin settings. */
export async function Footer({
  name,
  tagline,
  links,
}: {
  name?: string;
  tagline: ReactNode;
  links: NavLink[];
}) {
  const site = await getSiteSettings();
  const social = socialKeys.filter((k) => site[k]);

  return (
    <footer id="site-footer" className="bg-hero text-white/75">
      <Container className="relative flex flex-col gap-12 border-t border-white/10 pt-16 pb-10">
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[2_1_280px] flex-col gap-3.5">
            <Logo name={name} size={28} className="text-white" />
            <div className="max-w-[320px] text-sm leading-relaxed">
              {tagline}
            </div>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-[1_1_160px] flex-col gap-3 text-[15px]"
          >
            <h2 className="font-semibold text-white">Explore</h2>
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-[1_1_200px] flex-col gap-3 text-[15px]">
            <h2 className="font-semibold text-white">Contact</h2>
            <span>{site.phone}</span>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
            <span>{site.address}</span>
          </div>
          {social.length > 0 && (
            <div className="flex flex-[1_1_200px] flex-col gap-3 text-[15px]">
              <h2 className="font-semibold text-white">Follow</h2>
              <ul className="flex gap-2.5">
                {social.map((k) => (
                  <li key={k}>
                    <a
                      href={site[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={k}
                      className="flex size-11 items-center justify-center rounded-xl border border-white/20 capitalize transition-colors hover:border-white/50 hover:text-white"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        {socialIcons[k]}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[13px]">
          <span>
            © {site.copyrightYear || <CopyrightYear />} {site.companyName}. All
            rights reserved.
          </span>
          <Link href="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
