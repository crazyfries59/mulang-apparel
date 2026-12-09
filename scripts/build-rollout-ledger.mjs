#!/usr/bin/env node
/**
 * Builds lib/seo/rollout-ledger.json — the release schedule that decides which
 * product pages appear in /sitemap.xml and on what date.
 *
 * Why a checked-in ledger instead of computing the date at request time:
 * Google only trusts <lastmod> while it stays accurate. A page whose lastmod
 * moves every day without its copy changing gets the whole site's lastmod
 * ignored. So the date has to mean "this URL was published on that day", and it
 * has to survive a rebuild unchanged. A JSON file read at render time is the
 * only version of that which cannot drift.
 *
 * The schedule is a drip, not a dump. On 2026-11-16 266 URLs were submitted at
 * once and 240 came back "Discovered — currently not indexed", because the
 * crawl budget went to a wall of near-identical template pages. Ten a day lets
 * each batch get crawled and judged before the next one lands.
 *
 * Run: node scripts/build-rollout-ledger.mjs
 *      node scripts/build-rollout-ledger.mjs --reset   (keep released dates, reschedule the rest)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const catalogPath = resolve(root, "app/(site)/products/hongyu-products.json");
const ledgerPath = resolve(root, "lib/seo/rollout-ledger.json");

/** First batch goes out the day the catalogue re-entry shipped. */
const START_DATE = "2026-12-09";
/** The launch batch is larger: these are the pages that already had unique copy. */
const OPENING_BATCH = 20;
const DAILY_BATCH = 10;

/* These five live in the product catalogue but are really category pages with
   their own long-form copy, and sitemap.ts already lists them by hand. Excluding
   them here keeps one URL from being submitted twice with two different dates. */
const HAND_LISTED = new Set([
  "custom-baseball-cap-manufacturer",
  "custom-snapback-manufacturer",
  "custom-bucket-hat-manufacturer",
  "custom-beanie-manufacturer",
  "custom-african-print-hat-manufacturer",
]);

const catalog = JSON.parse(readFileSync(catalogPath, "utf8")).products;

const isOversized = (p) =>
  (p.attrs?.fit ?? []).some(
    (v) => String(v).toLowerCase().replace(/[^a-z]/g, "") === "oversized",
  );

/* Deterministic shuffle. Sorting by hash instead of keeping catalogue order
   means consecutive SKUs from the same shelf do not land in the same batch —
   ten near-identical tees in one day is exactly the pattern that got the
   previous submission rejected. */
const digest = (slug) =>
  createHash("sha1").update(slug).digest("hex").slice(0, 12);

const byHash = (a, b) => (digest(a) < digest(b) ? -1 : 1);

const oversized = catalog.filter(isOversized).map((p) => p.slug).sort(byHash);
const rest = catalog.filter((p) => !isOversized(p)).map((p) => p.slug).sort(byHash);
const queue = [...oversized, ...rest].filter((slug) => !HAND_LISTED.has(slug));

const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/* Any slug already carrying a date keeps it. Re-running the script after new
   SKUs land must never move a URL that Google has already crawled. */
let pinned = {};
if (process.argv.includes("--reset")) {
  try {
    const existing = JSON.parse(readFileSync(ledgerPath, "utf8"));
    for (const batch of existing.batches ?? []) {
      for (const slug of batch.slugs) {
        if (batch.date <= new Date().toISOString().slice(0, 10)) pinned[slug] = batch.date;
      }
    }
  } catch {
    pinned = {};
  }
}

const remaining = queue.filter((slug) => !pinned[slug]);
const batches = [];

const pinnedDates = [...new Set(Object.values(pinned))].sort();
for (const date of pinnedDates) {
  batches.push({ date, slugs: Object.keys(pinned).filter((s) => pinned[s] === date) });
}

const scheduled = Object.keys(pinned).length;
let cursor = scheduled === 0 ? 0 : batches.length;
let dayIndex = cursor;
while (remaining.length) {
  const size = dayIndex === 0 ? OPENING_BATCH : DAILY_BATCH;
  const slugs = remaining.splice(0, size);
  batches.push({ date: START_DATE === "" ? "" : addDays(START_DATE, dayIndex), slugs });
  dayIndex += 1;
}

batches.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

const total = batches.reduce((n, b) => n + b.slugs.length, 0);
const ledger = {
  /* Read by lib/seo/rollout.ts. Edit a date or swap a slug by hand and rebuild —
     no other file needs to know. */
  note:
    "Release schedule for product URLs in /sitemap.xml. A slug is public once its date has passed. Dates are publication dates, not build dates: never bump one without changing the page's copy.",
  generated: new Date().toISOString().slice(0, 10),
  oversizedCount: oversized.length,
  totalSlugs: total,
  firstDate: batches[0]?.date,
  lastDate: batches[batches.length - 1]?.date,
  batches,
};

writeFileSync(ledgerPath, `${JSON.stringify(ledger, null, 2)}\n`, "utf8");
console.log(
  `ledger: ${total} slugs across ${batches.length} batches, ${ledger.firstDate} → ${ledger.lastDate}`,
);
console.log(`oversized first: ${oversized.length} of ${total}`);
