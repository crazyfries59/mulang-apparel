/**
 * Locales other than English.
 *
 * English stays on the root path. New languages take a prefix (/de, /ar) rather
 * than moving English to /en: the reference site uses per-language prefixes on
 * every URL, but copying that means a full-site migration, and every URL that
 * is already indexed would have to be rediscovered through a 301. Google treats
 * an hreflang cluster as equivalent whether or not the paths share a prefix, so
 * the root path stays English and nothing that ranks today moves.
 *
 * The path segments stay in English under every prefix (/de/products, not
 * /de/produkte). The slugs are style numbers and category names, not copy;
 * translating them buys nothing in search and means every new page needs a
 * slug in five languages.
 */
export const LOCALES = ["de", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE = "en" as const;

export type SiteLocale = Locale | typeof DEFAULT_LOCALE;

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; dir: "ltr" | "rtl" }> = {
  de: { label: "Deutsch", htmlLang: "de", dir: "ltr" },
  ar: { label: "العربية", htmlLang: "ar", dir: "rtl" },
};

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** Prefix an English path for a locale. English keeps the bare path. */
export const localePath = (locale: SiteLocale, path: string) => {
  if (locale === DEFAULT_LOCALE) return path || "/";
  return path === "/" || path === "" ? `/${locale}` : `/${locale}${path}`;
};

/** Every language variant of one English path, for hreflang and sitemap. */
export const alternatesFor = (path: string, locales: readonly Locale[] = LOCALES) => ({
  "x-default": path,
  en: path,
  ...Object.fromEntries(locales.map((locale) => [locale, localePath(locale, path)])),
});
