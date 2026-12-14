import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { meta } from "@/content/meta";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { ContactCta } from "@/components/ContactCta";
import { process, services } from "@/content/services";
import { servicesFaqs } from "@/content/faq";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, serviceList } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({ path: "/services", ...meta.services });

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[...serviceList(services), faqPage(servicesFaqs), breadcrumbs([{ name: "Services", path: "/services" }])]} />
      <PageHero eyebrow="Services" title="Content, AI agents and marketing, built to work together.">
        Pick one service or combine them. Every engagement starts with a free call and a fixed proposal.
      </PageHero>

      <section className="py-16 md:py-32">
        <div className="container-x space-y-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="grid overflow-hidden border border-line bg-paper lg:grid-cols-[minmax(0,22rem)_1fr]"
            >
              <div className="relative aspect-[16/10] bg-ink lg:aspect-auto">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 352px, 100vw" className="object-cover" />
                <span className="absolute left-0 top-0 bg-ink px-4 py-2 font-serif text-3xl text-copper-light">
                  0{i + 1}
                </span>
              </div>
              <div className="grid gap-6 p-6 sm:gap-8 sm:p-8 md:grid-cols-[1.2fr_1fr_auto] md:items-start md:p-12">
              <div>
                <h2 className="font-serif text-[2rem] leading-tight sm:text-4xl">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-ink/70">{s.summary}</p>
                <Link href={`/work/${s.pillar}`} className="link-arrow mt-6">
                  See examples <span aria-hidden="true">→</span>
                </Link>
              </div>
              <ul className="space-y-3">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                    <span className="mt-2 h-px w-4 shrink-0 bg-copper" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="md:text-right">
                <p className="eyebrow text-stone">Price</p>
                <p className="mt-2 font-serif text-2xl">{s.price}</p>
              </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24 text-paper md:py-32">
        <div className="container-x">
          <p className="eyebrow text-copper-light">Process</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">How a project runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 md:gap-10 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="border-t border-paper/20 pt-6">
                <span className="font-serif text-4xl text-copper-light">{p.step}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection faqs={servicesFaqs} />

      <Reviews />
      <ContactCta />
    </>
  );
}
