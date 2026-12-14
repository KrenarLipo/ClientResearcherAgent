import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:gap-12 md:py-16">
        <div className="col-span-2">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">{site.description}</p>
        </div>

        <div>
          <h3 className="eyebrow text-paper/50">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/80 hover:text-copper-light">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-paper/80 hover:text-copper-light">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="eyebrow text-paper/50">Get in touch</h3>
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
            <li className="text-paper/50">{site.serviceArea}</li>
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
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-paper/40 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
