import type { MetadataRoute } from "next";
import { POSTS, postDateIso } from "./blog/posts";
import { SITE_URL } from "@/lib/site";
import { getCmsPosts } from "@/lib/content";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import { IMPORT_MARKETS } from "@/lib/content/import-guides";
import { CATEGORY_ARCHIVES } from "@/lib/seo/category-archives";

const STATIC_ROUTES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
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
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));

  /* The product pages are deliberately NOT listed here. They are template
     pages (~400 words, same layout, differing only in SKU, photo and GSM), and
     submitting all of them made Google mark 240 of 266 URLs as "Discovered -
     currently not indexed": the crawl budget went to near-duplicates instead of
     the pages that can rank. They stay crawlable and indexable through
     /products, the category landings and the related-styles block, they are just
     no longer queued ahead of the money pages. Re-add selected styles once the
     domain has authority and the pages carry unique copy. */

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
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    ...staticEntries,
    ...archiveEntries,
    ...importEntries,
    ...arabicEntries,
    ...headwearEntries,
    ...blogEntries,
  ];
}
