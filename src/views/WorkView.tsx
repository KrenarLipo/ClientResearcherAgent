import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, getPillar } from "@/content";
import { localePath, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, projectWorks } from "@/lib/schema";
import { FaqSection } from "@/components/FaqSection";
import {
  AudienceSection,
  First30Section,
  IncludesSection,
  PricingSection,
  ProofSection,
} from "@/components/ServiceSections";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";

export function workMetadata(locale: Locale, slug: string): Metadata {
  const pillar = getPillar(locale, slug);
  if (!pillar) return {};
  return pageMetadata({ locale, path: `/work/${pillar.slug}`, title: pillar.seoTitle, description: pillar.seoDescription });
}

export function WorkView({ locale, slug }: { locale: Locale; slug: string }) {
  const pillar = getPillar(locale, slug);
  if (!pillar) notFound();

  const { pillars, t } = getContent(locale);
  const w = t.work;
  const others = pillars.filter((p) => p.slug !== pillar.slug);
  const href = (path: string) => localePath(locale, path);
  const L =
    locale === "en"
      ? { service: "The service", who: "Who it's for", first30: "First 30 days", price: "Pricing", proof: "Proof", open: "View page" }
      : { service: "Shërbimi", who: "Për kë", first30: "30 ditët e para", price: "Çmimi", proof: "Prova", open: "Shiko faqen" };

  return (
    <>
      <JsonLd
        data={[
          ...projectWorks(locale, pillar),
          breadcrumbs(locale, [{ name: pillar.title, path: `/work/${pillar.slug}` }]),
          ...(pillar.faqs ? [faqPage(pillar.faqs)] : []),
        ]}
      />

      {/* Hero */}
      <section className="bg-ink text-paper">
        <div className="container-x grid items-end gap-10 pb-14 pt-28 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pb-20 md:pt-44">
          <div>
            <Link href={`${href("/")}#work`} className="text-sm text-paper/50 hover:text-paper">
              {w.allWork}
            </Link>
            <p className="eyebrow mt-6 text-copper-light md:mt-8">
              {pillar.number} · {pillar.kicker}
            </p>
            <h1 className="mt-4 font-serif text-[2.75rem] leading-[1.02] sm:text-5xl md:mt-5 md:text-7xl">{pillar.h1 ?? pillar.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg md:mt-8">{pillar.description}</p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
            <Image
              src={pillar.image}
              alt={pillar.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 35vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-line">
        <div className="container-x py-8 md:py-10">
          <ul className="flex flex-wrap gap-2 md:gap-3">
            {pillar.capabilities.map((c) => (
              <li key={c} className="border border-line px-3 py-1.5 text-[0.8rem] text-ink/75 md:px-4 md:py-2 md:text-sm">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for + problems solved */}
      <section className="py-16 md:py-28">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="eyebrow text-copper">{w.whoEyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{w.problemsTitle}</h2>
            <p className="mt-6 leading-relaxed text-ink/70">{pillar.audience}</p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {pillar.problems.map((item) => (
              <div key={item.problem} className="py-6 sm:py-8">
                <h3 className="font-serif text-2xl leading-snug sm:text-[1.75rem]">{item.problem}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{item.approach}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {pillar.includes && <IncludesSection data={pillar.includes} eyebrow={L.service} />}
      {pillar.audienceList && <AudienceSection data={pillar.audienceList} eyebrow={L.who} />}

      {/* How it works */}
      <section className="bg-ink py-16 text-paper md:py-24">
        <div className="container-x">
          <p className="eyebrow text-copper-light">{w.howEyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{w.howTitle}</h2>
          <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
            {pillar.steps.map((step, i) => (
              <li key={step.title} className="border-t border-paper/20 pt-6">
                <span className="font-serif text-4xl text-copper-light">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {pillar.first30 && <First30Section data={pillar.first30} eyebrow={L.first30} />}

      {pillar.proof && (
        <ProofSection data={pillar.proof} locale={locale} eyebrow={L.proof} openLabel={{ en: "View page", sq: "Shiko në shqip" }} />
      )}

      {/* Projects */}
      {!pillar.proof && (
        <>
      <section className="py-16 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">{w.projectsEyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{w.projectsTitle}</h2>

          {pillar.projects.length === 0 && (
            <div className="mt-10 max-w-2xl border-l-2 border-copper bg-paper-deep px-6 py-5 md:mt-14">
              <p className="font-semibold">{w.caseTitle}</p>
              <p className="mt-2 leading-relaxed text-ink/70">{w.caseText(pillar.title)}</p>
            </div>
          )}

          {pillar.projects.length > 0 && (
            <div className="mt-10 grid gap-6 lg:grid-cols-3 md:mt-14">
              {pillar.projects.map((project) => (
                <article key={project.title} className="relative flex flex-col border border-line bg-paper p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <p className="eyebrow text-stone">{project.client}</p>
                    {project.status && (
                      <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-copper">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-copper" aria-hidden="true" />
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-[1.75rem] leading-tight sm:mt-5 sm:text-3xl">{project.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/75">{project.summary}</p>
                  <div className="mt-6 border-l-2 border-copper bg-paper-deep px-4 py-3 text-sm text-ink/80">
                    <span className="font-semibold">{w.result} </span>
                    {project.outcome}
                  </div>
                  {project.link && (
                    <Link href={href(project.link.path)} className="link-arrow mt-6 text-copper">
                      {project.link.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="bg-ink/5 px-3 py-1 text-xs text-ink/70">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
        </>
      )}

      {pillar.pricing && (
        <PricingSection data={pillar.pricing} locale={locale} eyebrow={L.price} ctaLabel={t.common.bookCall} />
      )}
      {pillar.faqs && (
        <div className="border-t border-line">
          <FaqSection faqs={pillar.faqs} eyebrow={t.common.faqEyebrow} title={t.common.faqTitle} />
        </div>
      )}

      {/* Other areas */}
      <section className="bg-paper-deep py-14 md:py-20">
        <div className="container-x">
          <p className="eyebrow text-copper">{w.exploreMore}</p>
          <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={href(`/work/${p.slug}`)}
                className="group flex items-center justify-between gap-4 border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8"
              >
                <div>
                  <span className="font-serif text-xl text-copper">{p.number}</span>
                  <h3 className="mt-2 font-serif text-3xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{p.kicker}</p>
                </div>
                <span className="text-2xl transition-transform group-hover:translate-x-2" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta locale={locale} title={pillar.ctaTitle} />
    </>
  );
}
