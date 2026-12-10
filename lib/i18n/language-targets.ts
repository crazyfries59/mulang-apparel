import { ARABIC_PATHS } from "./pilot-routes";
import { isLandingPath, localesForLanding } from "./landing-pages";

/**
 * The languages the site actually serves, resolved per path.
 *
 * A switcher that lists a language the current page has no twin for sends the
 * visitor to a 404, so every entry here is derived from the route tree rather
 * than from a wish list:
 *
 *   German  app/(german)/de  → home, /products, /contact, five landings,
 *                              the three category shelves, every product detail
 *   Arabic  app/(arabic)/ar  → home, /products, /contact, three landings,
 *                              /labels-tags-packaging, /global-shipping,
 *                              the three category shelves, every product detail
 *
 * Adding French or Spanish later means adding one function that mirrors its
 * new route group; nothing in the UI has to change.
 */

export type LanguageCode = "en" | "de" | "ar";

export type LanguageTarget = {
  code: LanguageCode;
  /** Uppercase ISO code, as shown in the menu. */
  label: string;
  /** English name, used for the accessible label. */
  name: string;
  /** ISO 3166 code of the flag that stands for this language. */
  flag: "gb" | "de" | "sa" | "fr" | "es" | "it" | "nl";
  /** The twin of the current page, or the language root when there is none. */
  href: string;
  dir?: "rtl";
};

/** Drops a trailing slash and any query or hash so lookups stay predictable. */
function normalise(pathname: string): string {
  const path = (pathname || "/").split("?")[0].split("#")[0];
  if (path.length <= 1) return "/";
  return path.replace(/\/+$/, "") || "/";
}

/** Strips a /de or /ar prefix so the German and Arabic twins resolve against the
    same English path from every language. Without this the switcher would treat
    "/de/products" as an English path, find no German twin, and offer the wrong
    English link — which is exactly why the German and Arabic headers carried a
    hand-written "English" link instead of the real switcher. */
function toEnglishPath(path: string): string {
  if (path === "/de" || path === "/ar") return "/";
  if (path.startsWith("/de/")) return path.slice(3);
  if (path.startsWith("/ar/")) return path.slice(3);
  return path;
}

/* The category shelves that live under /products as their own routes. They look
   exactly like a product path, so a naive "is this a detail page" test treats
   "t-shirts" as a style number. Both route groups now build the three shelves,
   which is why the distinction only decides which path is offered, not whether
   one is. */
const PRODUCT_SHELVES = new Set(["t-shirts", "hoodies", "pants"]);

const isProductShelf = (path: string) => {
  const segment = /^\/products\/([^/]+)\/?$/.exec(path)?.[1];
  return segment !== undefined && PRODUCT_SHELVES.has(segment);
};

const isProductDetail = (path: string) =>
  /^\/products\/[^/]+$/.test(path) && !isProductShelf(path);

/* Paginated copies of a shelf have no translated twin (the German and Arabic
   shelves list the whole category on one page), so those fall back to the
   language's catalogue index. */
const isProductBrowse = (path: string) => path.startsWith("/products/");

export function germanHref(path: string): string | null {
  if (path === "/") return "/de";
  if (path === "/products" || path === "/contact") return `/de${path}`;
  if (isLandingPath(path) && localesForLanding(path).includes("de")) return `/de${path}`;
  if (isProductShelf(path)) return `/de${path}`;
  /* The German detail route builds the whole catalogue, not only the released
     drip, so a product page always has a twin. */
  if (isProductDetail(path)) return `/de${path}`;
  if (isProductBrowse(path)) return "/de/products";
  return null;
}

export function arabicHref(path: string): string | null {
  if (path === "/") return "/ar";
  if (path === "/products" || path === "/contact") return `/ar${path}`;
  if (isLandingPath(path) && localesForLanding(path).includes("ar")) return `/ar${path}`;
  if (isProductShelf(path)) return `/ar${path}`;
  if (isProductDetail(path)) return `/ar${path}`;
  if (isProductBrowse(path)) return "/ar/products";
  /* Arabic keeps two translated pages that are not landings. */
  if (Object.hasOwn(ARABIC_PATHS, path)) return ARABIC_PATHS[path as keyof typeof ARABIC_PATHS];
  return null;
}

/** Every language this path exists in, English first. Always contains English. */
export function languageTargets(pathname: string): LanguageTarget[] {
  const path = toEnglishPath(normalise(pathname));

  const targets: LanguageTarget[] = [
    { code: "en", label: "EN", name: "English", flag: "gb", href: path },
  ];

  const de = germanHref(path);
  if (de) targets.push({ code: "de", label: "DE", name: "Deutsch", flag: "de", href: de });

  const ar = arabicHref(path);
  if (ar) targets.push({ code: "ar", label: "AR", name: "العربية", flag: "sa", href: ar, dir: "rtl" });

  return targets;
}

/** English is the default; the prefixed groups announce themselves instead. */
export function currentLanguage(pathname: string): LanguageCode {
  const path = normalise(pathname);
  if (path === "/de" || path.startsWith("/de/")) return "de";
  if (path === "/ar" || path.startsWith("/ar/")) return "ar";
  return "en";
}
