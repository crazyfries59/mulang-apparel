/**
 * Reads the release schedule for product URLs.
 *
 * The dates in rollout-ledger.json are publication dates: a slug is listed in
 * /sitemap.xml from its batch date onward. Everything older stays listed, so the
 * file only ever grows — a URL that once appeared never silently disappears,
 * which is what makes Google treat its <lastmod> as meaningful.
 *
 * Regenerate after the catalogue changes: node scripts/build-rollout-ledger.mjs
 */
import ledger from "./rollout-ledger.json";

type Batch = { date: string; slugs: string[] };

const BATCHES = (ledger as { batches: Batch[] }).batches;

/** Ledger dates are calendar dates, so compare in UTC to avoid a local-midnight
 *  offset publishing tomorrow's batch 8 hours early in UTC+8. */
export const isoDay = (now: Date = new Date()) => now.toISOString().slice(0, 10);

export type ReleasedProduct = { slug: string; lastModified: string };

/** Every product page that is public as of `now`, with the date it went live. */
export function releasedProducts(now: Date = new Date()): ReleasedProduct[] {
  const today = isoDay(now);
  const live: ReleasedProduct[] = [];
  for (const batch of BATCHES) {
    if (batch.date > today) continue;
    for (const slug of batch.slugs) live.push({ slug, lastModified: batch.date });
  }
  return live;
}

export const nextBatch = (now: Date = new Date()) => {
  const today = isoDay(now);
  return BATCHES.find((batch) => batch.date > today) ?? null;
};
