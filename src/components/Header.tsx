"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { AccountLinks } from "./AccountLinks";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, switchLocalePath, type Locale } from "@/i18n";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = ui[locale];
  const nav = t.nav.map((item) => ({ label: item.label, href: localePath(locale, item.path) }));
  const other: Locale = locale === "en" ? "sq" : "en";
  const switchHref = switchLocalePath(pathname, other);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape,
  // and close if the window grows to desktop width.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-300 ${
          open
            ? "bg-ink py-3"
            : scrolled
              ? "bg-ink/95 py-3 shadow-lg backdrop-blur"
              : "bg-transparent py-4 lg:py-5"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Logo tone="light" href={localePath(locale, "/")} label={t.common.logoLabel} />

          <nav className="hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-6 2xl:gap-8" aria-label={t.common.mainNav}>
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-copper after:transition-all ${
                    active ? "text-paper after:w-full" : "text-paper/70 after:w-0 hover:text-paper hover:after:w-full"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={switchHref}
              hrefLang={other}
              lang={other}
              title={t.common.switchAria}
              className="text-sm font-medium tracking-wide text-paper/70 transition-colors hover:text-paper"
            >
              {t.common.switchLabel}
            </a>
            <AccountLinks t={t.common} variant="desktop" />
            <Link href={localePath(locale, "/contact")} className="btn-primary px-5! py-2.5!">
              {t.common.contact}
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
          <a
            href={switchHref}
            hrefLang={other}
            lang={other}
            title={t.common.switchAria}
            className="px-2 py-2 text-xs font-semibold uppercase tracking-widest text-paper/70 hover:text-paper"
          >
            {other.toUpperCase()}
          </a>
          <button
            type="button"
            className="relative -mr-2 h-11 w-11 text-paper"
            aria-label={open ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute left-2.5 h-0.5 w-6 bg-current transition-all duration-300 ${open ? "top-[21px] rotate-45" : "top-[14px]"}`}
            />
            <span
              className={`absolute left-2.5 top-[21px] h-0.5 w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-2.5 h-0.5 w-6 bg-current transition-all duration-300 ${open ? "top-[21px] -rotate-45" : "top-[28px]"}`}
            />
          </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a sibling of the header (not inside it) so it always covers the full screen. */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 overflow-hidden bg-ink transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-copper/20 blur-3xl"
          aria-hidden="true"
        />
        <nav className="container-x relative flex h-full flex-col overflow-y-auto pb-10 pt-24" aria-label={t.common.mobileNav}>
          <ul>
            {nav.map((item, i) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="border-b border-paper/10">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-baseline gap-4 py-4 transition-colors ${active ? "text-copper-light" : "text-paper"}`}
                  >
                    <span className="w-6 text-xs font-semibold tracking-widest text-paper/40">0{i + 1}</span>
                    <span className="font-serif text-[2rem] leading-none">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto grid gap-3 pt-10">
            <AccountLinks t={t.common} variant="mobile" onNavigate={close} />
            <Link href={localePath(locale, "/contact")} onClick={close} className="btn-primary w-full">
              {t.common.bookCall}
            </Link>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="eyebrow text-paper/40">{t.common.email}</p>
                <a href={`mailto:${site.email}`} className="mt-2 block break-all text-paper/80">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="eyebrow text-paper/40">{t.common.phone}</p>
                <a href={site.phoneHref} className="mt-2 block text-paper/80">
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
