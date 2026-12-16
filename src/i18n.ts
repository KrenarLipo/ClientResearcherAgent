// Languages. English lives at the root (/about), Albanian under /sq (/sq/about).
// Most pages use the same path in both languages, so switching language only
// adds or removes the /sq prefix. Exceptions:
//  - `localizedPaths`: pages with their own address in a language
//    (/work/marketing in Albanian is /sq/agjenci-marketingu).
//  - `singleLocalePaths`: sections that exist in one language only (the
//    Albanian blog); switching language from there goes to the home page.

export const locales = ["en", "sq"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const ogLocale: Record<Locale, string> = { en: "en_US", sq: "sq_AL" };

const localizedPaths: Partial<Record<Locale, Record<string, string>>> = {
  sq: {
    "/work/marketing": "/agjenci-marketingu",
    "/work/content-creation": "/influencer-marketing",
  },
};

const singleLocalePaths: Partial<Record<Locale, string[]>> = { sq: ["/blog"] };

/** The path of a page in a given language: localePath("sq", "/about") → "/sq/about". */
export function localePath(locale: Locale, path: string) {
  const own = localizedPaths[locale]?.[path] ?? path;
  if (locale === defaultLocale) return own;
  return own === "/" ? `/${locale}` : `/${locale}${own}`;
}

/** True if this language shows the page at its own address instead of the shared path. */
export function hasLocalizedPath(locale: Locale, path: string) {
  return Boolean(localizedPaths[locale]?.[path]);
}

/** True for pages that exist in this language only (no hreflang alternates). */
export function isSingleLocale(locale: Locale, path: string) {
  return (singleLocalePaths[locale] ?? []).some((p) => path === p || path.startsWith(`${p}/`));
}

/** The current page in the other language, for the language switcher. */
export function switchLocalePath(pathname: string, to: Locale) {
  const from: Locale = pathname === "/sq" || pathname.startsWith("/sq/") ? "sq" : "en";
  let base = from === "sq" ? (pathname === "/sq" ? "/" : pathname.slice(3)) : pathname;
  if (isSingleLocale(from, base)) return localePath(to, "/");
  const shared = Object.entries(localizedPaths[from] ?? {}).find(([, own]) => own === base);
  if (shared) base = shared[0];
  return localePath(to, base);
}
