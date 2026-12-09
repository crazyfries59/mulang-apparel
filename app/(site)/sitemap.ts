import type { MetadataRoute } from "next";
import { POSTS, postDateIso } from "./blog/posts";
import { SITE_URL } from "@/lib/site";
import { getCmsPosts } from "@/lib/content";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import { IMPORT_MARKETS } from "@/lib/content/import-guides";
import { CATEGORY_ARCHIVES } from "@/lib/seo/category-archives";
import { releasedProducts } from "@/lib/seo/rollout";
import { alternatesFor } from "@/lib/i18n/locales";

/* Only German pages that actually exist. Arabic keeps its own seven-page pilot
   and is listed separately below, so neither language advertises an hreflang
   target that 404s. */
const GERMAN_ROUTES = ["/de", "/de/products", "/de/contact"];

/* The only date that may appear as <lastmod>. It is the day this copy actually
   changed, not the day the site was built. Google keeps using a site's lastmod
   only while it stays accurate; a date that moves on every deploy teaches it to
   ignore the whole file, which is worse than shipping no dates at all. Add a
   page here only when its wording really changed. */
const COPY_UPDATED = "2026-12-09";

const STATIC_ROUTES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const, updated: COPY_UPDATED },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" as const, updated: COPY_UPDATED },
  { path: "/t-shirt-manufacturer", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/custom-hoodie-manufacturer", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/custom-streetwear-manufacturer", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/custom-caps-manufacturer", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/custom-pants-manufacturer", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/global-shipping", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/import-apparel-from-china", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/labels-tags-packaging", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/solutions", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/fabrics", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/technology", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/payment-method", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/manufacturing", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /* Only the three English pages that have a German counterpart carry the
     hreflang pair; the rest would point at a 404. */
  const ENGLISH_WITH_GERMAN = new Set(["", "/products", "/contact"]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...("updated" in route && route.updated ? { lastModified: route.updated } : {}),
    ...(ENGLISH_WITH_GERMAN.has(route.path)
      ? { alternates: { languages: alternatesFor(route.path || "/", ["de"]) } }
      : {}),
  }));

  /* Each released style is listed twice — English and German — with the pair
     cross-referenced through hreflang, which is how the reference site turns 238
     styles into 1,190 product URLs. Arabic is left out of the cluster until its
     product pages exist; an hreflang pointing at a 404 is worse than no cluster. */
  const productEntries: MetadataRoute.Sitemap = releasedProducts().flatMap(({ slug, lastModified }) => {
    const path = `/products/${slug}`;
    const languages = alternatesFor(path, ["de"]);
    return [
      {
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
      {
        url: `${SITE_URL}/de${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
    ];
  });

  const germanEntries: MetadataRoute.Sitemap = GERMAN_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: COPY_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: {
      languages: alternatesFor(path === "/de" ? "/" : path.replace(/^\/de/, ""), ["de"]),
    },
  }));

  /* The product pages used to be left out entirely. That protected the crawl
     budget but capped what could ever be indexed, and the catalogue's own pages
     are now the only thing on the site that competes with the reference site's
     238 styles across five languages. They are back, on the drip above. */

  /* The five headwear pages are the exception: they are category pages behind a
     product URL, each with its own long-form copy in lib/content/cap-copy.ts and
     a link from /custom-caps-manufacturer. Listing them is what moves headwear
     from "discovered through a client-rendered grid" to "queued". */
  const headwearEntries: MetadataRoute.Sitemap = [
    "custom-baseball-cap-manufacturer",
    "custom-snapback-manufacturer",
    "custom-bucket-hat-manufacturer",
    "custom-beanie-manufacturer",
    "custom-african-print-hat-manufacturer",
  ].map((slug) => ({
    url: `${SITE_URL}/products/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const cmsPosts = await getCmsPosts();
  const publishedPosts = [
    ...(cmsPosts ?? []).map((post) => ({ slug: post.slug, date: post.publishedAt })),
    ...POSTS.filter((post) => post.published && !cmsPosts?.some((cmsPost) => cmsPost.slug === post.slug))
      .map((post) => ({ slug: post.slug, date: postDateIso(post.date) })),
  ];
  const blogEntries: MetadataRoute.Sitemap = publishedPosts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const arabicEntries: MetadataRoute.Sitemap = Object.values(ARABIC_PATHS).map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  /* The import guides are the only pages on the site written for a specific
     destination market: duty base, importer registration, labelling and clearance
     differ per country, so each one answers a query only that country's buyers
     type. They are listed individually because they are the pages meant to carry
     the US / UK / EU / CA / AU traffic. */
  const importEntries: MetadataRoute.Sitemap = IMPORT_MARKETS.map((market) => ({
    url: `${SITE_URL}/import-apparel-from-china/${market.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  /* The three shelves big enough to own a page — 145 t-shirts, 73 hoodies and
     67 trousers, 86% of the line — now have real archive URLs with server-
     rendered cards and pagination. Only page 1 is listed; later pages are
     reached from the pagination links and would only dilute the queue. */
  const archiveEntries: MetadataRoute.Sitemap = CATEGORY_ARCHIVES.map((archive) => ({
    url: `${SITE_URL}${archive.path}`,
    lastModified: COPY_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    ...staticEntries,
    ...archiveEntries,
    ...productEntries,
    ...germanEntries,
    ...importEntries,
    ...arabicEntries,
    ...headwearEntries,
    ...blogEntries,
  ];
}
