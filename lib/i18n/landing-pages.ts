import { alternatesFor, type Locale } from "./locales";

/**
 * The commercial category pages, and which languages actually have one.
 *
 * Kept in one place because hreflang has to be symmetric: if the German page
 * lists an English sibling, the English page has to list the German one, or
 * Google sees a half-declared cluster and may drop the whole annotation. Both
 * sides read this map, so a page cannot be added in one language only.
 */
export const LANDING_PATHS = [
  "/t-shirt-manufacturer",
  "/custom-hoodie-manufacturer",
  "/custom-pants-manufacturer",
  "/custom-streetwear-manufacturer",
  "/custom-caps-manufacturer",
] as const;

export type LandingPath = (typeof LANDING_PATHS)[number];

/**
 * Arabic has three of the five landing pages (its pilot); the other two exist in
 * English and German only, and are not advertised as Arabic siblings because
 * they would point at a 404.
 */
const LANDING_LOCALES: Record<LandingPath, Locale[]> = {
  "/t-shirt-manufacturer": ["de", "ar"],
  "/custom-hoodie-manufacturer": ["de", "ar"],
  "/custom-streetwear-manufacturer": ["de", "ar"],
  "/custom-pants-manufacturer": ["de"],
  "/custom-caps-manufacturer": ["de"],
};

export const localesForLanding = (path: LandingPath): Locale[] => LANDING_LOCALES[path];

/** Narrows an arbitrary route to a landing path, for callers that hold a string. */
export const isLandingPath = (path: string): path is LandingPath =>
  (LANDING_PATHS as readonly string[]).includes(path);

/** hreflang + canonical for one landing page, identical from every language. */
export const landingAlternates = (path: LandingPath, canonical: string) => ({
  canonical,
  languages: alternatesFor(path, LANDING_LOCALES[path]),
});
