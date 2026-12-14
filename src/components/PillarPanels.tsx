import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/i18n";

/**
 * Full-width row of the three areas of work.
 * Desktop: hovering (or keyboard-focusing) a panel widens it and reveals the details.
 * Mobile/touch: panels stack and the details are always visible.
 */
export function PillarPanels({ locale }: { locale: Locale }) {
  const { pillars, t } = getContent(locale);
  return (
    <div className="flex flex-col lg:h-[82vh] lg:max-h-[860px] lg:min-h-[620px] lg:flex-row">
      {pillars.map((p) => (
        <Link
          key={p.slug}
          href={localePath(locale, `/work/${p.slug}`)}
          className="group relative flex min-h-[520px] flex-1 overflow-hidden border-paper/10 outline-none transition-[flex-grow] duration-700 ease-out first:border-l-0 lg:min-h-0 lg:border-l lg:hover:grow-[1.7] lg:focus-visible:grow-[1.7]"
        >
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-45 transition duration-700 lg:opacity-90 group-hover:scale-105 group-hover:opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/20 lg:via-ink/55 lg:to-transparent transition-colors duration-700"
            aria-hidden="true"
          />
          <span
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-copper transition-transform duration-700 group-hover:scale-x-100"
            aria-hidden="true"
          />

          <div className="relative mt-auto w-full max-w-lg px-6 py-10 text-paper md:p-10">
            <span className="font-serif text-4xl text-copper-light md:text-5xl">{p.number}</span>
            <p className="eyebrow mt-5 text-paper/60">{p.kicker}</p>
            <h3 className="mt-3 font-serif text-[2.25rem] leading-tight md:text-4xl xl:text-5xl">{p.title}</h3>

            {/* Details: always open on mobile, revealed on hover/focus on desktop */}
            <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
              <div className="overflow-hidden">
                <p className="mt-5 leading-relaxed text-paper/80">{p.description}</p>
                <ul className="mt-6 space-y-2 border-t border-paper/15 pt-6">
                  {p.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm text-paper/75">
                      <span className="mt-2 h-px w-4 shrink-0 bg-copper-light" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <span className="link-arrow mt-7 text-copper-light">
              {t.common.viewProjects} <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
