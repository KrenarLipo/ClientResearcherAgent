import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPillar, pillars } from "@/content/pillars";
import { ContactCta } from "@/components/ContactCta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pillar = getPillar((await params).slug);
  if (!pillar) return {};
  return { title: `${pillar.title} Projects`, description: pillar.intro };
}

export default async function WorkPage({ params }: Props) {
  const pillar = getPillar((await params).slug);
  if (!pillar) notFound();

  const others = pillars.filter((p) => p.slug !== pillar.slug);

  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-paper">
        <div className="container-x grid items-end gap-12 pb-20 pt-36 md:grid-cols-[1.4fr_1fr] md:pt-44">
          <div>
            <Link href="/#work" className="text-sm text-paper/50 hover:text-paper">
              ← All work
            </Link>
            <p className="eyebrow mt-8 text-copper-light">
              {pillar.number} · {pillar.kicker}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] md:text-7xl">{pillar.title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75">{pillar.description}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden md:max-w-none">
            <Image
              src={pillar.image}
              alt={pillar.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 35vw, 80vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-line">
        <div className="container-x py-10">
          <ul className="flex flex-wrap gap-3">
            {pillar.capabilities.map((c) => (
              <li key={c} className="border border-line px-4 py-2 text-sm text-ink/75">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <p className="eyebrow text-copper">Selected projects</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">Recent work</h2>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillar.projects.map((project) => (
              <article key={project.title} className="relative flex flex-col border border-line bg-paper p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-stone">{project.client}</p>
                  {project.status && (
                    <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-copper">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-copper" aria-hidden="true" />
                      {project.status}
                    </span>
                  )}
                  {project.sample && (
                    <span className="shrink-0 bg-ink px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-widest text-paper">
                      Sample
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-tight">{project.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-ink/75">{project.summary}</p>
                <div className="mt-6 border-l-2 border-copper bg-paper-deep px-4 py-3 text-sm text-ink/80">
                  <span className="font-semibold">Result: </span>
                  {project.outcome}
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <li key={t} className="bg-ink/5 px-3 py-1 text-xs text-ink/70">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Other areas */}
      <section className="bg-paper-deep py-20">
        <div className="container-x">
          <p className="eyebrow text-copper">Explore more</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group flex items-center justify-between border border-line bg-paper p-8 transition-colors hover:border-ink"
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

      <ContactCta title={`Need help with ${pillar.title}?`} />
    </>
  );
}
