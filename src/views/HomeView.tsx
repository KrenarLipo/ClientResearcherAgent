import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { faqPage } from "@/lib/schema";
import { Reviews } from "@/components/Reviews";
import { ContactCta } from "@/components/ContactCta";
import { HeroSlider } from "@/components/HeroSlider";
import { PillarPanels } from "@/components/PillarPanels";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { Rich } from "@/components/Rich";

export function homeMetadata(locale: Locale): Metadata {
  return pageMetadata({ locale, path: "/", ...getContent(locale).meta.home });
}

export function HomeView({ locale }: { locale: Locale }) {
  const { pillars, services, process, homeFaqs, t } = getContent(locale);
  const href = (path: string) => localePath(locale, path);

  return (
    <>
      <JsonLd data={faqPage(homeFaqs)} />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-copper/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-28 sm:pt-32 md:grid-cols-[1.2fr_1fr] md:gap-10 lg:min-h-[min(100svh,980px)] lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:pb-20 lg:pt-28">
          <div>
            <ul className="eyebrow flex flex-col gap-1.5 text-copper-light lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3 lg:gap-y-2">
              {t.site.roles.map((r, i) => (
                <li key={r} className="flex items-center gap-3">
                  {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-copper-light/60 lg:block" aria-hidden="true" />}
                  {r}
                </li>
              ))}
            </ul>
            <h1 className="mt-5 font-serif text-[3.75rem] leading-[0.98] sm:mt-6 sm:text-7xl xl:text-8xl">
              Alice <span className="italic text-copper-light">Blade</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 sm:mt-8 sm:text-xl">{t.site.tagline}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-paper/60">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper-light" aria-hidden="true" />
              {t.site.location}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:gap-4">
              <Link href={href("/contact")} className="btn-primary px-4 sm:px-7">
                {t.common.bookCall}
              </Link>
              <a href="#work" className="btn-outline-light px-4 sm:px-7">
                {t.home.seeWork}
              </a>
            </div>

            <ul className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-paper/15 pt-6 sm:mt-16 sm:gap-6 sm:pt-8">
              {pillars.map((p) => (
                <li key={p.slug}>
                  <Link href={href(`/work/${p.slug}`)} className="group block">
                    <span className="font-serif text-2xl text-copper-light">{p.number}</span>
                    <span className="mt-1 block text-sm text-paper/70 transition-colors group-hover:text-paper">
                      {p.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative w-full">
            <div
              className="absolute -inset-4 hidden translate-x-8 translate-y-8 border border-copper/40 lg:block"
              aria-hidden="true"
            />
            <HeroSlider alts={t.slides} showPhotoLabel={t.common.showPhoto} />
            <Link
              href={href("/ai-lead-generation")}
              className="group absolute bottom-0 left-0 bg-paper px-5 py-3.5 text-ink shadow-xl transition-colors hover:bg-paper-deep lg:-bottom-6 lg:-left-6 lg:px-6 lg:py-4"
            >
              <span className="eyebrow block text-copper">{t.home.nowBuilding}</span>
              <span className="mt-1 block font-serif text-lg lg:text-xl">
                {t.home.nowBuildingName}{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Three areas of work ───────── */}
      <section id="work" className="scroll-mt-16 bg-ink text-paper">
        <div className="container-x flex flex-col justify-between gap-6 pb-10 pt-16 md:flex-row md:items-end md:pb-14 md:pt-32">
          <div className="max-w-2xl">
            <p className="eyebrow text-copper-light">{t.home.workEyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
              <Rich text={t.home.workTitle} />
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-paper/50 lg:block">{t.home.workHint}</p>
        </div>
        <PillarPanels locale={locale} />
      </section>

      {/* ───────── About teaser ───────── */}
      <section className="bg-ink-soft text-paper">
        <div className="container-x grid items-center gap-10 py-16 md:grid-cols-[1fr_1.3fr] md:gap-14 md:py-32">
          <div className="relative aspect-[4/5] w-full overflow-hidden md:mx-auto md:aspect-[3/5] md:max-w-sm">
            <Image
              src="/images/alice-studio-full.jpg"
              alt={t.home.aboutImageAlt}
              fill
              sizes="(min-width: 768px) 384px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="eyebrow text-copper-light">{t.home.aboutEyebrow}</p>
            <h2 className="mt-4 font-serif text-[2.1rem] leading-tight md:text-5xl">{t.home.aboutTitle}</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-paper/70 md:mt-8">{t.home.aboutText}</p>
            <Link href={href("/about")} className="link-arrow mt-8 text-copper-light md:mt-10">
              {t.home.aboutLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="py-16 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-copper">{t.home.servicesEyebrow}</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t.home.servicesTitle}</h2>
            </div>
            <Link href={href("/services")} className="link-arrow">
              {t.home.allServices} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3 md:mt-14">
            {services.map((s, i) => (
              <div key={s.title} className="group flex flex-col bg-paper">
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8 md:p-10">
                  <span className="font-serif text-2xl text-copper">0{i + 1}</span>
                  <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/70">{s.summary}</p>
                  <Link href={href(`/work/${s.pillar}`)} className="link-arrow mt-8">
                    {t.home.seeExamples} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {t.marketingLink && (
            <p className="mt-10 max-w-3xl leading-relaxed text-ink/70">
              {t.marketingLink.before}
              <Link href={localePath(locale, "/work/marketing")} className="font-semibold text-copper underline underline-offset-4">
                {t.marketingLink.anchor}
              </Link>
              {t.marketingLink.after}
            </p>
          )}

          <ol className="mt-14 grid gap-8 sm:grid-cols-2 md:mt-20 md:gap-10 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="border-t-2 border-ink pt-6">
                <span className="eyebrow text-copper">
                  {t.home.step} {p.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews locale={locale} />
      <FaqSection faqs={homeFaqs} eyebrow={t.common.faqEyebrow} title={t.home.faqTitle} />
      <ContactCta locale={locale} />
    </>
  );
}
