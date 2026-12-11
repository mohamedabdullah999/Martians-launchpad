import type { Faq as FaqItem } from "@/lib/content/types";

export function Faq({
  faqs,
  title = "Questions people ask",
  ctaPrefix = "Still unsure?",
  ctaHref = "#apply",
  ctaLabel = "Apply and we will call you →",
}: {
  faqs: FaqItem[];
  title?: string;
  ctaPrefix?: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  if (faqs.length === 0) return null;
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-section-alt">
      <div className="mx-auto flex max-w-[880px] flex-col gap-10 px-6 py-28">
        <h2
          id="faq-title"
          className="reveal text-center font-display text-[clamp(34px,4.2vw,56px)] leading-[1.05] font-bold tracking-[-0.025em] text-balance"
        >
          {title}
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details
              key={f.id}
              className="group reveal rounded-2xl border border-line bg-surface px-6.5 py-5.5"
            >
              <summary className="flex min-h-7 cursor-pointer items-center justify-between gap-4 text-lg font-semibold">
                {f.q}
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-chip text-chip-text transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3.5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="text-center text-muted">
          {ctaPrefix}{" "}
          <a
            href={ctaHref}
            className="font-semibold text-primary-text hover:underline"
          >
            {ctaLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
