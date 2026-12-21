// Sections shared by the English work pages and the Albanian service pages:
// who it's for, the first 30 days, how pricing works and links to real work.

import Link from "next/link";
import { localePath, type Locale } from "@/i18n";

export type IncludesData = { title: string; items: { title: string; text: string; example?: string }[] };
export type AudienceData = { title: string; items: { title: string; text: string }[] };
export type First30Data = { title: string; intro: string; items: { time: string; title: string; text: string }[] };
export type PricingData = { title: string; paragraphs: string[] };
export type ProofData = {
  title: string;
  intro: string;
  items: { label: string; title: string; text: string; path: string; lang?: Locale }[];
};

export function AudienceSection({ data, eyebrow }: { data: AudienceData; eyebrow: string }) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="eyebrow text-copper">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{data.title}</h2>
        </div>
        <ul className="grid gap-x-10 gap-y-2 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0">
          {data.items.map((a) => (
            <li key={a.title} className="py-5">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="mt-1 leading-relaxed text-ink/70">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function First30Section({ data, eyebrow }: { data: First30Data; eyebrow: string }) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">{data.title}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{data.intro}</p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {data.items.map((item) => (
            <li key={item.time} className="border-t-2 border-ink pt-5">
              <p className="eyebrow text-copper">{item.time}</p>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PricingSection({
  data,
  locale,
  eyebrow,
  ctaLabel,
}: {
  data: PricingData;
  locale: Locale;
  eyebrow: string;
  ctaLabel: string;
}) {
  return (
    <section className="bg-paper-deep py-16 md:py-24">
      <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="eyebrow text-copper">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{data.title}</h2>
        </div>
        <div className="space-y-5 leading-relaxed text-ink/80">
          {data.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link href={localePath(locale, "/contact")} className="btn-primary mt-2">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Links to real work on the site. Never list invented projects here. */
export function ProofSection({
  data,
  locale,
  eyebrow,
  openLabel,
}: {
  data: ProofData;
  locale: Locale;
  eyebrow: string;
  openLabel: Record<Locale, string>;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">{data.title}</h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">{data.intro}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {data.items.map((item) => {
            const target = item.lang ?? locale;
            const inner = (
              <>
                <p className="eyebrow text-stone">{item.label}</p>
                <h3 className="mt-4 font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">{item.text}</p>
                <span className="link-arrow mt-6 text-copper">
                  {openLabel[target]} <span aria-hidden="true">→</span>
                </span>
              </>
            );
            const cls = "flex flex-col border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8";
            // Links into the other language cross root layouts, so use a plain <a>.
            return target !== locale ? (
              <a key={item.path} href={localePath(target, item.path)} hrefLang={target} className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={item.path} href={localePath(locale, item.path)} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function IncludesSection({ data, eyebrow }: { data: IncludesData; eyebrow: string }) {
  return (
    <section className="bg-paper-deep py-16 md:py-24">
      <div className="container-x">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">{data.title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {data.items.map((item) => (
            <div key={item.title} className="border border-line bg-paper p-6 sm:p-8">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{item.text}</p>
              {item.example && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink/60">{item.example}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
