/**
 * Categories that own a category landing page (one primary keyword per page, so
 * two pages never compete for the same term). Used by the product detail page,
 * the catalogue listing and the footer to link the product pages back up to the
 * middle layer — the 240+ product pages are otherwise only reachable from
 * /products and the sitemap.
 */
export type CategoryLanding = {
  path: string;
  /** Primary keyword the landing page owns. */
  keyword: string;
  /** Short label for link text. */
  label: string;
};

export const CATEGORY_LANDINGS: Record<string, CategoryLanding> = {
  "t-shirts": { path: "/t-shirt-manufacturer", keyword: "t-shirt manufacturer", label: "T-Shirts" },
  hoodies: { path: "/custom-hoodie-manufacturer", keyword: "custom hoodie manufacturer", label: "Hoodies" },
  /* Pants is 67 styles (31 sweatpants + 30 shorts) and owned no landing page
     until now, while the competitor ranks page one for "350 gsm sweatpants"
     and "400gsm sweatpants" with a 300-word template. */
  pants: { path: "/custom-pants-manufacturer", keyword: "custom sweatpants manufacturer", label: "Sweatpants & Shorts" },
  /* Accessories is the headwear shelf (5 styles: 4 cap blocks + 1 print hat), so
     the category link goes to the headwear landing page instead of the thin
     /products?cat=accessories listing. */
  accessories: { path: "/custom-caps-manufacturer", keyword: "custom cap manufacturer", label: "Caps & Hats" },
};

export const landingForCategory = (category: string): CategoryLanding | undefined =>
  CATEGORY_LANDINGS[category];

export const CATEGORY_LANDING_LIST = Object.values(CATEGORY_LANDINGS);
