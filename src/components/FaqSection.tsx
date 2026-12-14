import type { Faq } from "@/content/faq";

/** Visible FAQ list. Pair it with faqPage() structured data on the same page. */
export function FaqSection({ faqs, eyebrow = "FAQ", title = "Common questions" }: { faqs: Faq[]; eyebrow?: string; title?: string }) {
  return (
    <section className="py-16 md:py-32">
      <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
        <div>
          <p className="eyebrow text-copper">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{title}</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5 sm:py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold sm:text-lg">
                {f.q}
                <span className="text-2xl text-copper transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
