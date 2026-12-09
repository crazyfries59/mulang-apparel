/**
 * Which shelves own a real archive URL.
 *
 * Kept in its own module (no long copy, no server-only imports) because the
 * client-side catalogue filter also needs it: those three links have to leave
 * /products instead of filtering it in place, otherwise the old ?cat= URLs and
 * the new archive pages compete for the same query.
 *
 * The eleven smaller shelves stay as ?cat= filters — they hold 2–9 styles each.
 */
export const CATEGORY_ARCHIVE_PATHS = {
  "t-shirts": "/products/t-shirts",
  hoodies: "/products/hoodies",
  pants: "/products/pants",
} as const;

export type ArchiveSlug = keyof typeof CATEGORY_ARCHIVE_PATHS;

export const isArchiveSlug = (slug: string): slug is ArchiveSlug => slug in CATEGORY_ARCHIVE_PATHS;

/** One helper for every category link on the site, so no page invents its own. */
export const categoryHref = (slug: string): string =>
  slug === "all" ? "/products" : (CATEGORY_ARCHIVE_PATHS[slug as ArchiveSlug] ?? `/products?cat=${slug}`);
