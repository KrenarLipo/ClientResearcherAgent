import type { Metadata } from "next";
import { getContent } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage } from "@/lib/schema";
import { LogoMark } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";

export function contactMetadata(locale: Locale): Metadata {
  return pageMetadata({ locale, path: "/contact", ...getContent(locale).meta.contact });
}

export function ContactView({ locale }: { locale: Locale }) {
  const { meta, t } = getContent(locale);
  const c = t.contact;

  return (
    <>
      <JsonLd
        data={[
          webPage(locale, "ContactPage", "/contact", meta.contact.title),
          breadcrumbs(locale, [{ name: t.common.contact, path: "/contact" }]),
        ]}
      />
      <PageHero eyebrow={c.eyebrow} title={c.title}>
        {c.text}
      </PageHero>

      <section className="py-16 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(c.emailSubject)}`}
                className="group border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8"
              >
                <p className="eyebrow text-copper">{t.common.email}</p>
                <p className="mt-4 break-all font-serif text-2xl">{site.email}</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">{c.writeMe}</p>
              </a>
              <a href={site.phoneHref} className="group border border-line bg-paper p-6 transition-colors hover:border-ink sm:p-8">
                <p className="eyebrow text-copper">{t.common.phone}</p>
                <p className="mt-4 font-serif text-2xl">{site.phone}</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">{c.callMe}</p>
              </a>
            </div>

            {site.bookingUrl && (
              <a
                href={site.bookingUrl}
                className="group mt-4 block border border-line bg-paper p-6 transition-colors hover:border-ink sm:mt-6 sm:p-8"
              >
                <p className="eyebrow text-copper">{c.bookOnline}</p>
                <p className="mt-4 font-serif text-2xl">{c.pickTime}</p>
                <p className="mt-6 text-sm text-ink/60 group-hover:text-ink">{c.openCalendar}</p>
              </a>
            )}

            <div className="mt-4 border border-line bg-paper p-6 sm:mt-6 sm:p-8">
              {site.socials.length > 0 && (
                <>
                  <p className="eyebrow text-copper">{c.follow}</p>
                  <ul className="mb-6 mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                    {site.socials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} className="btn-outline-dark w-full px-5! py-2.5! sm:w-auto">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="eyebrow text-copper">{c.serviceArea}</p>
              <p className="mt-4 font-serif text-2xl">{t.site.serviceArea}</p>
              <p className="mt-3 text-sm text-ink/60">{c.serviceAreaNote}</p>
            </div>

            <div className="mt-12 md:mt-16">
              <h2 className="font-serif text-3xl">{c.callTitle}</h2>
              <p className="mt-6 leading-relaxed text-ink/80">{c.callText}</p>
            </div>

            <div className="mt-12 md:mt-16">
              <h2 className="font-serif text-3xl">{c.nextTitle}</h2>
              <ol className="mt-8 space-y-6">
                {c.steps.map((s, i) => (
                  <li key={s} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink font-serif text-lg text-paper">
                      {i + 1}
                    </span>
                    <p className="pt-2 text-ink/80">{s}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="self-start bg-ink p-6 text-paper sm:p-10 md:p-12">
            <LogoMark className="h-12 w-12 text-paper" />
            <h2 className="mt-8 font-serif text-3xl">{c.asideTitle}</h2>
            <p className="mt-3 text-sm text-paper/60">{c.asideIntro}</p>
            <ul className="mt-8 space-y-5">
              {c.prep.map((item) => (
                <li key={item} className="flex items-start gap-4 text-paper/80">
                  <span className="mt-2.5 h-px w-5 shrink-0 bg-copper-light" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-paper/15 pt-8">
              <p className="eyebrow text-copper-light">{c.responseLabel}</p>
              <p className="mt-2 font-serif text-2xl">{c.responseValue}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
