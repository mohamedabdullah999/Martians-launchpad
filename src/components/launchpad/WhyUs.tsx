import { launchpad as brand } from "@/config/brand";
import { comparison } from "@/content/launchpad";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/primitives";

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-section-alt">
      <Container className="flex flex-col gap-14 py-28">
        <div className="reveal flex max-w-[680px] flex-col gap-3.5">
          <Eyebrow>Why choose us</Eyebrow>
          <SectionTitle>
            <span id="why-title">Not just another course</span>
          </SectionTitle>
          <p className="text-[17px] leading-relaxed text-muted">
            Most courses stop at a certificate. We connect three things that usually live apart.
          </p>
        </div>

        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
          <li className="card-in card-glow card-lift group flex flex-col gap-3.5 rounded-[20px] border border-line bg-surface p-8">
            <svg className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 8l10-5 10 5-10 5z" />
              <path d="M6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
            </svg>
            <h3 className="font-display text-2xl font-bold">Education</h3>
            <p className="leading-relaxed text-muted">Structured, practical programs taught through projects, not slides.</p>
          </li>
          <li className="card-in card-glow card-lift group flex flex-col gap-3.5 rounded-[20px] border border-line bg-surface p-8">
            <svg className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--primary-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
            </svg>
            <h3 className="font-display text-2xl font-bold">Preparation</h3>
            <p className="leading-relaxed text-muted">CV, portfolio, interviews and workplace skills, built into every track.</p>
          </li>
          <li className="card-in card-glow card-lift group flex flex-col gap-3.5 rounded-[20px] border border-transparent [background:var(--access-bg)] p-8 text-white">
            <svg className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--access-icon)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="5" cy="17" r="2.5" />
              <circle cx="19" cy="7" r="2.5" />
              <circle cx="12" cy="12" r="2" />
              <path d="M7 15.5l3.5-2.5M13.8 10.8 17 8.5" />
            </svg>
            <h3 className="font-display text-2xl font-bold">Access</h3>
            <p className="leading-relaxed text-white/90">An evaluated internship on real Martians client projects, then a recommendation for top performers.</p>
          </li>
        </ul>

        <div className="reveal overflow-x-auto rounded-[20px] border border-line bg-surface">
          <table className="w-full min-w-[560px] border-collapse text-base">
            <caption className="sr-only">What you get with a typical course compared with {brand.name}</caption>
            <thead>
              <tr className="text-left">
                <th scope="col" className="px-7 py-5 font-semibold text-muted">What you get</th>
                <th scope="col" className="w-[22%] px-7 py-5 font-semibold text-muted">Typical course</th>
                <th scope="col" className="w-[22%] bg-chip px-7 py-5 font-bold text-chip-text">{brand.name}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="px-7 py-4.5 text-left font-normal">{row.label}</th>
                  <td className="px-7 py-4.5 text-muted">{row.them}</td>
                  <td className="bg-chip px-7 py-4.5 font-semibold text-chip-text">{row.us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
