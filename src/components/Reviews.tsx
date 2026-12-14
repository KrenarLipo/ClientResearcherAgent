import { reviews } from "@/content/reviews";
import { ui } from "@/content/ui";
import type { Locale } from "@/i18n";

function Stars({ rating, outOf }: { rating: number; outOf: string }) {
  return (
    <div className="flex gap-1 text-copper" aria-label={`${rating} ${outOf}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < rating ? "fill-current" : "fill-line"}`} aria-hidden="true">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews({ locale }: { locale: Locale }) {
  if (reviews.length === 0) return null;
  const t = ui[locale].reviews;

  return (
    <section className="bg-paper-deep py-16 md:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow text-copper">{t.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t.title}</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:mt-14">
          {reviews.map((r, i) => (
            <figure key={i} className="relative flex flex-col border border-line bg-paper p-6 sm:p-8">
              <Stars rating={r.rating} outOf={t.outOf} />
              <span className="mt-6 font-serif text-6xl leading-none text-copper/30" aria-hidden="true">
                “
              </span>
              <blockquote className="-mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink/80">{r.quote}</blockquote>
              <figcaption className="mt-8 border-t border-line pt-5">
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-stone">{r.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
