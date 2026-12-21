import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localServicesSq } from "@/content/localServices.sq";
import { localePath } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, localService } from "@/lib/schema";
import { ContactCta } from "@/components/ContactCta";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { Rich } from "@/components/Rich";

type Key = keyof typeof localServicesSq;

export function localServiceMetadata(key: Key): Metadata {
  const s = localServicesSq[key];
  return pageMetadata({ locale: "sq", path: s.path, title: s.seoTitle, description: s.seoDescription });
}

/** Albanian local service page (Albanian version of an English work page). */
export function LocalServiceView({ serviceKey }: { serviceKey: Key }) {
  const s = localServicesSq[serviceKey];
  const href = (path: string) => localePath("sq", path);

  return (
    <>
      <JsonLd
        data={[
          localService("sq", s.path, s.serviceName, s.serviceType, s.seoDescription),
          faqPage(s.faqs),
          breadcrumbs("sq", [{ name: s.serviceType, path: s.path }]),
        ]}
      />

      {/* Hero */}
      <section className="bg-ink text-paper">
        <div className="container-x grid items-end gap-10 pb-14 pt-28 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pb-20 md:pt-44">
          <div>
            <p className="eyebrow text-copper-light">{s.eyebrow}</p>
            <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.04] sm:text-5xl md:text-6xl">
              <Rich text={s.title} />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg md:mt-8">{s.lead}</p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:gap-4 md:mt-10">
              <Link href={href("/contact")} className="btn-primary px-7">
                Rezervo takim falas
              </Link>
              <a href={localePath("en", s.path)} hrefLang="en" lang="en" className="btn-outline-light px-7">
                {s.englishLink}
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
            <Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">{s.introTitle}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink/75">
            {s.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-paper-deep py-16 md:py-24">
        <div className="container-x">
          <p className="eyebrow text-copper">Shërbimi</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{s.includesTitle}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {s.includes.map((item) => (
              <div key={item.title} className="border border-line bg-paper p-6 sm:p-8">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{item.text}</p>
                {item.example && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink/60">{item.example}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      {s.audience && (
        <section className="py-16 md:py-24">
          <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="eyebrow text-copper">Për kë</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{s.audience.title}</h2>
            </div>
            <ul className="grid gap-x-10 gap-y-2 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0">
              {s.audience.items.map((a) => (
                <li key={a.title} className="py-5">
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink/70">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Process & timeline */}
      <section className="bg-ink py-16 text-paper md:py-24">
        <div className="container-x">
          <p className="eyebrow text-copper-light">Procesi</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{s.processTitle}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-10">
            {s.process.map((step, i) => (
              <li key={step.title} className="border-t border-paper/20 pt-6">
                <span className="font-serif text-4xl text-copper-light">0{i + 1}</span>
                <p className="eyebrow mt-4 text-paper/60">{step.time}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* First 30 days */}
      {s.first30 && (
        <section className="py-16 md:py-24">
          <div className="container-x">
            <p className="eyebrow text-copper">30 ditët e para</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">{s.first30.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{s.first30.intro}</p>
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
              {s.first30.items.map((item) => (
                <li key={item.time} className="border-t-2 border-ink pt-5">
                  <p className="eyebrow text-copper">{item.time}</p>
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Results */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="eyebrow text-copper">Rezultatet</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{s.resultsTitle}</h2>
          </div>
          <div className="space-y-5">
            {s.results.map((p) => (
              <p key={p} className="border-l-2 border-copper pl-5 leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
            <Link href={href(s.related.path)} className="link-arrow pt-4 text-copper">
              {s.related.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      {s.pricing && (
        <section className="bg-paper-deep py-16 md:py-24">
          <div className="container-x grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="eyebrow text-copper">Çmimi</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{s.pricing.title}</h2>
            </div>
            <div className="space-y-5 leading-relaxed text-ink/80">
              {s.pricing.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Link href={href("/contact")} className="btn-primary mt-2">
                Rezervo takim falas
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Proof: real work only */}
      {s.proof && (
        <section className="py-16 md:py-24">
          <div className="container-x">
            <p className="eyebrow text-copper">Prova</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">{s.proof.title}</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">{s.proof.intro}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {s.proof.items.map((item) => {
                const inner = (
                  <>
                    <p className="eyebrow text-stone">{item.label}</p>
                    <h3 className="mt-4 font-serif text-2xl">{item.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink/70">{item.text}</p>
                    <span className="link-arrow mt-6 text-copper">
                      {item.lang === "en" ? "Open in English" : "Shiko faqen"} <span aria-hidden="true">→</span>
                    </span>
                  </>
                );
                const cls = "flex flex-col border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8";
                return item.lang === "en" ? (
                  <a key={item.path} href={localePath("en", item.path)} hrefLang="en" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link key={item.path} href={href(item.path)} className={cls}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div className="border-t border-line">
        <FaqSection faqs={s.faqs} eyebrow="Pyetje të shpeshta" title={s.faqTitle} />
      </div>

      <ContactCta locale="sq" title={s.ctaTitle} />
    </>
  );
}
