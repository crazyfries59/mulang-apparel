import type { MetadataRoute } from "next";
import { POSTS, postDateIso } from "./blog/posts";
import { SITE_URL } from "@/lib/site";
import { getCmsPosts } from "@/lib/content";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import { IMPORT_MARKETS } from "@/lib/content/import-guides";
import { CATEGORY_ARCHIVES } from "@/lib/seo/category-archives";
import { releasedProducts } from "@/lib/seo/rollout";
import { alternatesFor, localePath } from "@/lib/i18n/locales";
import { LANDING_PATHS, localesForLanding, type LandingPath } from "@/lib/i18n/landing-pages";

/* The three paths that exist in all three languages. A path joins this list only
   when its translation is live — an hreflang pointing at a 404 teaches Google to
   distrust the whole cluster, which costs more than the extra URL gains. */
const TRANSLATED_PATHS = ["/", "/products", "/contact"];
const TRANSLATED_LOCALES = ["de", "ar"] as const;

const isLandingPath = (path: string): path is LandingPath =>
  (LANDING_PATHS as readonly string[]).includes(path);

/* The only date that may appear as <lastmod>. It is the day this copy actually
   changed, not the day the site was built. Google keeps using a site's lastmod
   only while it stays accurate; a date that moves on every deploy teaches it to
   ignore the whole file, which is worse than shipping no dates at all. Add a
   page here only when its wording really changed. */
const COPY_UPDATED = "2026-12-09";

/* The day the German and Arabic category shelves went live. They carry a newer
   date than COPY_UPDATED because they are new URLs, not changed ones: a lastmod
   that moves without the page changing is what teaches Google to ignore the
   field. */
const SHELF_ADDED = "2026-12-10";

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
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => {
    const key = route.path || "/";
    /* A landing page is translated into whichever languages actually have it,
       so its cluster is read from the same map the page metadata uses. A path
       cannot be advertised in a language that has no page behind it. */
    const languages = isLandingPath(key)
      ? alternatesFor(key, localesForLanding(key))
      : TRANSLATED_PATHS.includes(key)
        ? alternatesFor(key, TRANSLATED_LOCALES)
        : undefined;
    return {
      url: `${SITE_URL}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...("updated" in route && route.updated ? { lastModified: route.updated } : {}),
      ...(languages ? { alternates: { languages } } : {}),
    };
  });

  /* The translated landing pages themselves. English versions already sit in
     STATIC_ROUTES, so this list carries the non-English ones only. */
  const landingEntries: MetadataRoute.Sitemap = LANDING_PATHS.flatMap((path) =>
    localesForLanding(path).map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified: COPY_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: alternatesFor(path, localesForLanding(path)) },
    })),
  );

  /* Each released style is listed three times — English, German and Arabic —
     cross-referenced through hreflang. That cluster is how the reference site
     turns 238 styles into 1,190 product URLs; the count comes from languages,
     not from submitting the same page harder. */
  const productEntries: MetadataRoute.Sitemap = releasedProducts().flatMap(({ slug, lastModified }) => {
    const path = `/products/${slug}`;
    const languages = alternatesFor(path, TRANSLATED_LOCALES);
    return [
      { url: `${SITE_URL}${path}`, lastModified },
      { url: `${SITE_URL}/de${path}`, lastModified },
      { url: `${SITE_URL}/ar${path}`, lastModified },
    ].map((entry) => ({
      ...entry,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages },
    }));
  });

  const translatedEntries: MetadataRoute.Sitemap = TRANSLATED_LOCALES.flatMap((locale) =>
    TRANSLATED_PATHS.map((path) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified: COPY_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: alternatesFor(path, TRANSLATED_LOCALES) },
    })),
  );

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

  /* Pages that are also landing pages are listed by landingEntries above with a
     full hreflang cluster; listing them here as well would put the same URL in
     the file twice and lose the cluster annotation on the second copy. The same
     applies to the three paths that exist in all three languages: those already
     come from translatedEntries, with a cluster this loop cannot build. */
  const arabicEntries: MetadataRoute.Sitemap = Object.entries(ARABIC_PATHS)
    .filter(
      ([englishPath]) =>
        !isLandingPath(englishPath) && !TRANSLATED_PATHS.includes(englishPath),
    )
    .map(([, path]) => ({ url: `${SITE_URL}${path}` }));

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
     67 trousers, 86% of the line — exist in all three languages since the
     German and Arabic route groups build them too. English page 1 is listed
     with the full cluster; later pages are reached from the pagination links and
     would only dilute the queue. */
  const archiveEntries: MetadataRoute.Sitemap = CATEGORY_ARCHIVES.flatMap((archive) => {
    const languages = alternatesFor(archive.path);
    const english: MetadataRoute.Sitemap = [
      {
        url: `${SITE_URL}${archive.path}`,
        lastModified: COPY_UPDATED,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        alternates: { languages },
      },
    ];
    const translated: MetadataRoute.Sitemap = TRANSLATED_LOCALES.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, archive.path)}`,
      lastModified: SHELF_ADDED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages },
    }));
    return [...english, ...translated];
  });

  return [
    ...staticEntries,
    ...archiveEntries,
    ...productEntries,
    ...translatedEntries,
    ...landingEntries,
    ...importEntries,
    ...arabicEntries,
    ...headwearEntries,
    ...blogEntries,
  ];
}
