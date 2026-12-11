import Image from "next/image";
import Link from "next/link";
import { pillars } from "@/content/pillars";
import { services, process } from "@/content/services";
import { site } from "@/content/site";
import { Reviews } from "@/components/Reviews";
import { ContactCta } from "@/components/ContactCta";
import { HeroSlider } from "@/components/HeroSlider";
import { PillarPanels } from "@/components/PillarPanels";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  image: `${site.url}/images/alice-portrait.jpg`,
  areaServed: "Worldwide",
  knowsAbout: ["Content creation", "AI agent development", "Digital marketing"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-copper/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative grid min-h-[min(100svh,980px)] items-center gap-14 pb-20 pt-36 lg:grid-cols-[1.25fr_1fr] lg:pt-28">
          <div>
            <p className="eyebrow text-copper-light">{site.role}</p>
            <h1 className="mt-6 font-serif text-6xl leading-[0.98] sm:text-7xl xl:text-8xl">
              Alice <span className="italic text-copper-light">Blade</span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-paper/80">{site.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Book a free call
              </Link>
              <a href="#work" className="btn-outline-light">
                See my work
              </a>
            </div>

            <ul className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-paper/15 pt-8">
              {pillars.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="group block">
                    <span className="font-serif text-2xl text-copper-light">{p.number}</span>
                    <span className="mt-1 block text-sm text-paper/70 transition-colors group-hover:text-paper">
                      {p.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 translate-x-8 translate-y-8 border border-copper/40" aria-hidden="true" />
            <HeroSlider />
            <div className="absolute -bottom-6 -left-6 bg-paper px-6 py-4 text-ink shadow-xl">
              <p className="eyebrow text-copper">Now building</p>
              <p className="mt-1 font-serif text-xl">Client Researcher Agent</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Three areas of work ───────── */}
      <section id="work" className="scroll-mt-16 bg-ink text-paper">
        <div className="container-x flex flex-col justify-between gap-6 pb-14 pt-24 md:flex-row md:items-end md:pt-32">
          <div className="max-w-2xl">
            <p className="eyebrow text-copper-light">What I do</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
              Three skills. <span className="italic text-copper-light">One goal:</span> more customers for you.
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-paper/50 lg:block">Hover over an area to see the details. Click to see the projects.</p>
        </div>
        <PillarPanels />
      </section>

      {/* ───────── About teaser ───────── */}
      <section className="bg-ink-soft text-paper">
        <div className="container-x grid items-center gap-14 py-24 md:grid-cols-[1fr_1.3fr] md:py-32">
          <div className="relative mx-auto aspect-[3/5] w-full max-w-xs overflow-hidden md:max-w-sm">
            <Image
              src="/images/alice-studio-full.jpg"
              alt="Alice Blade in a grey suit"
              fill
              sizes="(min-width: 768px) 384px, 80vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="eyebrow text-copper-light">About Alice</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Creative enough to make people stop scrolling. Technical enough to automate what comes next.
            </h2>
            <p className="mt-8 max-w-xl leading-relaxed text-paper/70">
              Most businesses hire a content creator, a developer and a marketer, then spend their time making them work
              together. I do all three, so your content, your tools and your campaigns are built as one system with one
              purpose: bringing you customers.
            </p>
            <Link href="/about" className="link-arrow mt-10 text-copper-light">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-copper">Services</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">How we can work together</h2>
            </div>
            <Link href="/services" className="link-arrow">
              All services & process <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
            {services.map((s, i) => (
              <div key={s.title} className="group flex flex-col bg-paper">
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8 md:p-10">
                  <span className="font-serif text-2xl text-copper">0{i + 1}</span>
                  <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/70">{s.summary}</p>
                  <Link href={`/work/${s.pillar}`} className="link-arrow mt-8">
                    See examples <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <ol className="mt-20 grid gap-10 md:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="border-t-2 border-ink pt-6">
                <span className="eyebrow text-copper">Step {p.step}</span>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews />
      <ContactCta />
    </>
  );
}
