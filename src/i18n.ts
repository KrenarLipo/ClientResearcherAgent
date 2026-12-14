// Languages. English lives at the root (/about), Albanian under /sq (/sq/about).
// Both languages use the same page paths, so switching language only adds or
// removes the /sq prefix.

export const locales = ["en", "sq"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const ogLocale: Record<Locale, string> = { en: "en_US", sq: "sq_AL" };

/** The path of a page in a given language: localePath("sq", "/about") → "/sq/about". */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** The current page in the other language, for the language switcher. */
export function switchLocalePath(pathname: string, to: Locale) {
  const base = pathname === "/sq" ? "/" : pathname.startsWith("/sq/") ? pathname.slice(3) : pathname;
  return localePath(to, base);
}
