/**
 * Long-form copy for a product page, derived from the product's own fields.
 *
 * The 331 detail pages share one layout. At ~490 words with no prose they read
 * as near-duplicates, which is why Google queued 240 of 266 and then dropped
 * them. Each language module adds roughly 300 words per page, but the point is
 * not length: it is that two pages in the same shelf should not share many words
 * at all. Every sentence is either read from the record — weight, material, size
 * run, cut, surface, composition, decoration route, MOQ, lead time — or chosen
 * from a pool by a hash of the slug. Five independent pools crossed with the
 * data slots mean two styles at the same weight in the same fit still read
 * differently, and the sitemap backfill stops re-creating the 11-16 problem.
 *
 * Nothing here invents a capability, a customer or a lead time.
 *
 * The copy itself lives in ./narrative/<locale>.ts. English is the original and
 * is unchanged; German was written as German rather than translated, because
 * German subordinate clauses put the verb last and a German buyer reads 320 g/m²
 * but never 320 gsm.
 */
import type { Product } from "@/app/(site)/products/data";
import type { SiteLocale } from "@/lib/i18n/locales";
import { EN_NARRATIVE } from "./narrative/en";
import { DE_NARRATIVE } from "./narrative/de";
import { makePick, type NarrativeLocale, type ProductNarrative } from "./narrative/types";

export type { ProductNarrative };

const MODULES: Record<SiteLocale, NarrativeLocale> = {
  en: EN_NARRATIVE,
  de: DE_NARRATIVE,
  /* Arabic product pages do not exist yet; pointing at English keeps the type
     total, and no Arabic route can render it until one is added. */
  ar: EN_NARRATIVE,
};

export function productNarrative(product: Product, locale: SiteLocale = "en"): ProductNarrative {
  /* Falls back to English rather than throwing: a locale that has no module yet
     (ar today) should still render a product page, just not in its own words. */
  const module = MODULES[locale] ?? EN_NARRATIVE;
  return {
    heading: module.heading,
    paragraphs: module.build(product, makePick(product.slug)),
  };
}
