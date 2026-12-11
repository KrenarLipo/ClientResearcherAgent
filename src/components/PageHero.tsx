import type { ReactNode } from "react";

/** Dark header band used at the top of inner pages. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-ink pb-20 pt-40 text-paper md:pb-24 md:pt-48">
      <div className="container-x">
        <p className="eyebrow text-copper-light">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.05] md:text-7xl">{title}</h1>
        {children && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">{children}</div>}
      </div>
    </section>
  );
}
