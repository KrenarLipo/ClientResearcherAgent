import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogIndexSq, getPostSq, postsSq } from "@/content/blog.sq";
import { localePath } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { article, breadcrumbs, faqPage } from "@/lib/schema";
import { ContactCta } from "@/components/ContactCta";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Rich } from "@/components/Rich";

const href = (path: string) => localePath("sq", path);
const formatDate = (iso: string) => new Intl.DateTimeFormat("sq", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export function blogIndexMetadata(): Metadata {
  return pageMetadata({ locale: "sq", path: "/blog", title: blogIndexSq.seoTitle, description: blogIndexSq.description });
}

export function BlogIndexView() {
  const b = blogIndexSq;
  return (
    <>
      <JsonLd data={breadcrumbs("sq", [{ name: "Blog", path: "/blog" }])} />
      <PageHero eyebrow={b.eyebrow} title={<Rich text={b.title} />}>
        <p>{b.lead}</p>
      </PageHero>
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {postsSq.map((p) => (
            <article key={p.slug} className="group flex flex-col border border-line bg-paper">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="eyebrow text-stone">
                  <time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time> · {p.readingMinutes} {b.minutes}
                </p>
                <h2 className="mt-4 font-serif text-2xl leading-snug">
                  <Link href={href(`/blog/${p.slug}`)} className="hover:text-copper">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">{p.description}</p>
                <Link href={href(`/blog/${p.slug}`)} className="link-arrow mt-6 text-copper" aria-hidden="true" tabIndex={-1}>
                  {b.read} <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta locale="sq" />
    </>
  );
}

export function articleMetadata(slug: string): Metadata {
  const p = getPostSq(slug);
  if (!p) return {};
  return pageMetadata({ locale: "sq", path: `/blog/${p.slug}`, title: p.seoTitle, description: p.description, type: "article" });
}

export function ArticleView({ slug }: { slug: string }) {
  const p = getPostSq(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;

  return (
    <>
      <JsonLd
        data={[
          article("sq", path, p),
          faqPage(p.faqs),
          breadcrumbs("sq", [
            { name: "Blog", path: "/blog" },
            { name: p.title, path },
          ]),
        ]}
      />

      <section className="bg-ink pb-14 pt-32 text-paper md:pb-20 md:pt-44">
        <div className="container-x max-w-4xl">
          <Link href={href("/blog")} className="text-sm text-paper/60 hover:text-paper">
            ← Blog
          </Link>
          <h1 className="mt-6 font-serif text-[2.3rem] leading-[1.08] sm:text-5xl md:text-6xl">{p.title}</h1>
          <p className="mt-6 text-sm text-paper/60">
            Nga <Link href={href("/about")} className="text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-paper">Alice Blade</Link> ·{" "}
            <time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time> · {p.readingMinutes} {blogIndexSq.minutes}
          </p>
        </div>
      </section>

      <article className="py-14 md:py-20">
        <div className="container-x max-w-3xl">
          <div className="relative mb-10 aspect-[16/9] overflow-hidden md:mb-14">
            <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            {p.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          {p.sections.map((s) => (
            <section key={s.title} className="mt-12 md:mt-14">
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">{s.title}</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-ink/80">
                {s.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              {s.example && (
                <p className="mt-6 border-l-2 border-copper bg-paper-deep px-5 py-4 leading-relaxed text-ink/80">{s.example}</p>
              )}
              {s.link && (
                <p className="mt-5 text-lg leading-relaxed text-ink/80">
                  {s.link.before}
                  <Link href={href(s.link.path)} className="font-semibold text-copper underline underline-offset-4">
                    {s.link.anchor}
                  </Link>
                  {s.link.after}
                </p>
              )}
            </section>
          ))}

          <aside className="mt-14 bg-ink p-8 text-paper md:mt-20 md:p-10">
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">{p.cta.title}</h2>
            <p className="mt-4 leading-relaxed text-paper/75">{p.cta.text}</p>
            <Link href={href(p.cta.path)} className="btn-primary mt-8">
              {p.cta.label}
            </Link>
          </aside>
        </div>
      </article>

      <div className="border-t border-line">
        <FaqSection faqs={p.faqs} eyebrow="Pyetje të shpeshta" title="Pyetje rreth AI për bizneset" />
      </div>
    </>
  );
}

export const blogSlugs = postsSq.map((p) => p.slug);
