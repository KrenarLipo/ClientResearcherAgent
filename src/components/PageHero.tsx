import type { ReactNode } from "react";

/** Dark header band used at the top of inner pages. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-ink pb-14 pt-32 text-paper md:pb-24 md:pt-48">
      <div className="container-x">
        <p className="eyebrow text-copper-light">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[2.75rem] leading-[1.05] sm:text-5xl md:mt-5 md:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg md:mt-8">{children}</div>}
      </div>
    </section>
  );
}
