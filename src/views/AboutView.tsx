import type { Metadata } from "next";
import Image from "next/image";
import { getContent } from "@/content";
import type { Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { ContactCta } from "@/components/ContactCta";
import { JsonLd } from "@/components/JsonLd";
import { Rich } from "@/components/Rich";

// TODO(bio): replace the introduction (ui.ts → about.lead / about.paragraphs) with
// Alice's real bio when it is ready: background, how she started, notable work.
// Keep the Tirana paragraph.

export function aboutMetadata(locale: Locale): Metadata {
  return pageMetadata({ locale, path: "/about", ...getContent(locale).meta.about });
}

export function AboutView({ locale }: { locale: Locale }) {
  const { meta, t } = getContent(locale);
  const a = t.about;

  return (
    <>
      <JsonLd
        data={[
          webPage(locale, "AboutPage", "/about", meta.about.title),
          breadcrumbs(locale, [{ name: t.nav[4].label, path: "/about" }]),
        ]}
      />
      <PageHero eyebrow={a.eyebrow} title={<Rich text={a.title} />} />

      <section className="py-16 md:py-32">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <div className="grid grid-cols-2 gap-4 self-start">
            <div className="relative col-span-2 aspect-[4/5] overflow-hidden">
              <Image
                src="/images/alice-portrait.jpg"
                alt={a.imageAlts[0]}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/images/alice-profile.jpg" alt={a.imageAlts[1]} fill sizes="20vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/alice-studio-full.jpg"
                alt={a.imageAlts[2]}
                fill
                sizes="20vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-ink/80 sm:text-lg">
            <p className="font-serif text-[1.75rem] leading-snug text-ink sm:text-3xl">{a.lead}</p>
            {a.paragraphs.map((p) => (
              <p key={p}>
                <Rich text={p} variant="strong" />
              </p>
            ))}

            <h2 className="sr-only">{a.valuesTitle}</h2>
            <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {a.values.map((v) => (
                <div key={v.title}>
                  <h3 className="text-base font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep py-16 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">{a.whoEyebrow}</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">{a.whoTitle}</h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">{a.whoText}</p>
          <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
            {a.audiences.map((item) => (
              <div key={item.title} className="border border-line bg-paper p-6 sm:p-8">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
