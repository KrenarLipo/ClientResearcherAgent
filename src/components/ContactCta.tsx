import Link from "next/link";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, type Locale } from "@/i18n";
import { LogoMark } from "./Logo";

export function ContactCta({ locale, title }: { locale: Locale; title?: string }) {
  const t = ui[locale];
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-copper/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative flex flex-col items-center py-16 text-center md:py-32">
        <LogoMark className="h-12 w-12 text-paper" />
        <p className="eyebrow mt-8 text-copper-light">{t.cta.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-serif text-[2.25rem] leading-tight md:text-6xl">{title ?? t.cta.title}</h2>
        <p className="mt-6 max-w-xl leading-relaxed text-paper/70">{t.cta.text}</p>
        <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
          <Link href={localePath(locale, "/contact")} className="btn-primary">
            {t.common.bookCall}
          </Link>
          <a href={`mailto:${site.email}`} className="btn-outline-light">
            {site.email}
          </a>
        </div>
        <p className="mt-6 text-sm text-paper/50">
          {t.cta.orCall}{" "}
          <a href={site.phoneHref} className="text-paper/80 underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
            {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
