import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { leadAgent, leadAgentPath } from "@/content/leadAgent";
import { localePath, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, softwareApp } from "@/lib/schema";
import { ContactCta } from "@/components/ContactCta";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { Rich } from "@/components/Rich";

export function leadAgentMetadata(locale: Locale): Metadata {
  const c = leadAgent[locale];
  return pageMetadata({ locale, path: leadAgentPath, title: c.seoTitle, description: c.seoDescription });
}

export function LeadAgentView({ locale }: { locale: Locale }) {
  const c = leadAgent[locale];

  return (
    <>
      <JsonLd
        data={[
          softwareApp(locale, leadAgentPath, "Client Researcher Agent", c.lead, c.plans.items),
          faqPage(c.faqs),
          breadcrumbs(locale, [{ name: c.breadcrumb, path: leadAgentPath }]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-copper/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-end gap-10 pb-14 pt-28 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pb-20 md:pt-44">
          <div>
            <p className="eyebrow flex items-center gap-3 text-copper-light">
              <span className="h-2 w-2 animate-pulse rounded-full bg-copper-light" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.04] sm:text-5xl md:text-6xl lg:text-7xl">
              <Rich text={c.title} />
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg md:mt-8">{c.lead}</p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:gap-4 md:mt-10">
              <a href="#early-access" className="btn-primary px-7">
                {c.ctaJoin}
              </a>
              <Link href={localePath(locale, "/contact")} className="btn-outline-light px-7">
                {c.ctaDemo}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
            <Image
              src="/images/topics/ai-agents.jpg"
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(min-width: 768px) 35vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="py-16 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">{c.featuresEyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            <Rich text={c.featuresTitle} />
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{c.featuresIntro}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {c.features.map((f, i) => (
              <div key={f.title} className="border-t border-line pt-6">
                <span className="font-serif text-3xl text-copper">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink py-16 text-paper md:py-24">
        <div className="container-x">
          <p className="eyebrow text-copper-light">{c.howEyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{c.howTitle}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-5 lg:gap-8">
            {c.steps.map((step, i) => (
              <li key={step.title} className="border-t border-paper/20 pt-6">
                <span className="font-serif text-4xl text-copper-light">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Example workflow */}
      <section className="py-16 md:py-28">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="eyebrow text-copper">{c.example.eyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{c.example.title}</h2>
            <p className="mt-6 text-sm italic text-ink/60">{c.example.note}</p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {c.example.steps.map((s) => (
              <li key={s.label} className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <span className="eyebrow pt-1 text-copper">{s.label}</span>
                <p className="leading-relaxed text-ink/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What you receive + pricing */}
      <section className="bg-paper-deep py-16 md:py-24">
        <div className="container-x">
          <div>
            <p className="eyebrow text-copper">{c.deliverables.eyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{c.deliverables.title}</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.deliverables.items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-20 py-16 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">{c.plans.eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            <Rich text={c.plans.title} />
          </h2>
          <div className="mt-10 grid gap-10 lg:gap-6 md:mt-14 lg:grid-cols-3">
            {c.plans.items.map((plan) => {
              const featured = plan.id === "pro";
              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col border p-6 sm:p-8 ${featured ? "border-ink bg-ink text-paper" : "border-line bg-paper"}`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-6 bg-copper px-3 py-1 text-xs font-semibold text-paper sm:left-8">
                      {c.plans.recommended}
                    </span>
                  )}
                  <h3 className="font-serif text-3xl">{plan.name}</h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-5xl">{plan.price}</span>
                    {plan.period && <span className={featured ? "text-paper/70" : "text-ink/60"}>{plan.period}</span>}
                  </p>
                  <p className={`mt-4 leading-relaxed ${featured ? "text-paper/75" : "text-ink/70"}`}>{plan.text}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex gap-3 text-sm leading-relaxed ${featured ? "text-paper/85" : "text-ink/80"}`}>
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${featured ? "bg-copper-light" : "bg-copper"}`} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {plan.cta.href.startsWith("#") ? (
                    <a href={plan.cta.href} className={`mt-8 ${featured ? "btn-primary" : "btn-outline-dark"}`}>
                      {plan.cta.label}
                    </a>
                  ) : (
                    <Link href={localePath(locale, plan.cta.href)} className="btn-outline-dark mt-8">
                      {plan.cta.label}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/60">{c.plans.note}</p>
        </div>
      </section>

      {/* Who it's for + why */}
      <section className="py-16 md:py-28">
        <div className="container-x grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow text-copper">{c.forEyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              <Rich text={c.forTitle} />
            </h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {c.audiences.map((a) => (
                <li key={a.title} className="py-5">
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="mt-1 text-ink/70">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-copper">{c.whyEyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{c.whyTitle}</h2>
            <div className="mt-8 space-y-5">
              {c.why.map((p) => (
                <p key={p} className="border-l-2 border-copper bg-paper-deep px-5 py-4 leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Early access */}
      <section id="early-access" className="scroll-mt-20 bg-ink-soft py-16 text-paper md:py-28">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <div>
            <p className="eyebrow text-copper-light">{c.formEyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{c.formTitle}</h2>
            <p className="mt-6 leading-relaxed text-paper/70">{c.formText}</p>
          </div>
          <EarlyAccessForm locale={locale} t={c.form} />
        </div>
      </section>

      <FaqSection faqs={c.faqs} eyebrow="FAQ" title={c.faqTitle} />

      {/* Related pages */}
      <nav aria-label={c.related.title} className="border-t border-line">
        <div className="container-x py-12 md:py-16">
          <p className="eyebrow text-copper">{c.related.title}</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
            {c.related.links.map((l) => (
              <li key={l.path}>
                <Link href={localePath(locale, l.path)} className="link-arrow text-ink hover:text-copper">
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ContactCta locale={locale} title={c.ctaTitle} />
    </>
  );
}
