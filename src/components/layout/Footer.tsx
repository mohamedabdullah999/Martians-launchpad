import { cacheLife } from "next/cache";
import { brand } from "@/config/brand";
import { nav } from "@/content/site";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./Logo";

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.5M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  TikTok: <path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4 5 4" />,
};

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer id="contact" className="bg-hero text-white/75">
      <Container className="relative flex flex-col gap-12 border-t border-white/10 pt-16 pb-10">
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[2_1_280px] flex-col gap-3.5">
            <Logo size={28} className="text-white" />
            <p className="font-display text-[22px] text-white">
              From Learn to <span className="text-accent">Earn</span>
            </p>
            <p className="max-w-[300px] text-sm leading-relaxed">
              Practical learning, career preparation and access to internship opportunities with partner companies.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-[1_1_160px] flex-col gap-3 text-[15px]">
            <h2 className="font-semibold text-white">Explore</h2>
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
            <a href="#apply" className="hover:text-white">Apply</a>
          </nav>
          <div className="flex flex-[1_1_200px] flex-col gap-3 text-[15px]">
            <h2 className="font-semibold text-white">Contact</h2>
            <span>{brand.contact.phone}</span>
            <a href={`mailto:${brand.contact.email}`} className="hover:text-white">{brand.contact.email}</a>
            <span>{brand.contact.address}</span>
          </div>
          <div className="flex flex-[1_1_200px] flex-col gap-3 text-[15px]">
            <h2 className="font-semibold text-white">Follow</h2>
            <ul className="flex gap-2.5">
              {brand.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex size-11 items-center justify-center rounded-xl border border-white/20 transition-colors hover:border-white/50 hover:text-white"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      {icons[s.label]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[13px]">
          <span>
            © <CopyrightYear /> {brand.name}. All rights reserved.
          </span>
          <a href="/privacy" className="hover:text-white">Privacy Policy</a>
        </div>
      </Container>
    </footer>
  );
}
