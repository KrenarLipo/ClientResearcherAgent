import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, type Locale } from "@/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const links = [...t.nav, ...t.footerExtra, { label: t.common.contact, path: "/contact" }];

  return (
    <footer className="bg-ink text-paper">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:gap-12 md:py-16">
        <div className="col-span-2">
          <Logo tone="light" href={localePath(locale, "/")} label={t.common.logoLabel} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">{t.site.description}</p>
        </div>

        <div>
          <h3 className="eyebrow text-paper/50">{t.common.explore}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {links.map((item) => (
              <li key={item.path}>
                <Link href={localePath(locale, item.path)} className="text-paper/80 hover:text-copper-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Name, phone, email and service area: identical on every page. */}
        <div className="min-w-0">
          <h3 className="eyebrow text-paper/50">{t.common.getInTouch}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="font-semibold text-paper">{site.name}</li>
            <li>
              <a href={site.phoneHref} className="text-paper/80 hover:text-copper-light">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-words text-paper/80 hover:text-copper-light">
                {site.email}
              </a>
            </li>
            <li className="text-paper/50">{t.site.serviceArea}</li>
          </ul>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="uppercase tracking-widest text-paper/60 hover:text-copper-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-paper/60 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.common.rights}
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
