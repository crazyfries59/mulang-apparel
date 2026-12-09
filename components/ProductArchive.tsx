import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/app/(site)/products/data";
import { SITE_URL } from "@/lib/site";
import CategorySidebar from "@/components/CategorySidebar";
import ArchiveBrowser from "@/components/ArchiveBrowser";
import { oversizedFirst, toBrowseProduct } from "@/lib/products/specs";
import { alternatesFor } from "@/lib/i18n/locales";
import {
  ARCHIVE_PAGE_SIZE,
  CATEGORY_ARCHIVES,
  archivePageCount,
  archivePageHref,
  type ArchiveConfig,
} from "@/lib/seo/category-archives";

export function buildArchiveMetadata(archive: ArchiveConfig, page: number): Metadata {
  const isFirst = page <= 1;
  const canonical = archivePageHref(archive, page);
  return {
    title: { absolute: isFirst ? archive.title : `${archive.title} — Page ${page}` },
    description: archive.description,
    /* Page 1 is the twin of the German and Arabic shelves. Later pages are not:
       those languages list the whole category on one page, so /page/2 has no
       equivalent there and declaring one would point at a 404. An asymmetric
       cluster is discarded whole, which is why page 1 has to carry all three. */
    alternates: {
      canonical,
      ...(isFirst ? { languages: alternatesFor(canonical) } : {}),
    },
    openGraph: {
      title: archive.title,
      description: archive.description,
      url: `${SITE_URL}${canonical}`,
    },
  };
}

/**
 * Server-rendered archive for one category.
 *
 * /products itself is a client filter (useSearchParams), so its cards never
 * reach the first HTML a crawler receives. These archives are static routes
 * with real <Link> cards and real pagination, which is what gives the largest
 * three shelves an indexable URL of their own.
 *
 * `products` is the whole published catalogue, not just this shelf: the
 * category rail shows counts for every shelf, so it cannot be scoped down.
 */
export default function ProductArchive({
  archive,
  products,
  page,
}: {
  archive: ArchiveConfig;
  products: Product[];
  page: number;
}) {
  const shelf = oversizedFirst(products.filter((product) => product.cat === archive.slug));
  const totalPages = archivePageCount(shelf.length);
  const browsable = shelf.map(toBrowseProduct);
  const siblings = CATEGORY_ARCHIVES.filter((entry) => entry.slug !== archive.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: archive.h1,
      description: archive.description,
      url: `${SITE_URL}${archive.path}`,
      isPartOf: { "@type": "WebSite", name: "Mulang Apparel", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: archive.h1, item: `${SITE_URL}${archive.path}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {page > 1 && <link rel="prev" href={`${SITE_URL}${archivePageHref(archive, page - 1)}`} />}
      {page < totalPages && <link rel="next" href={`${SITE_URL}${archivePageHref(archive, page + 1)}`} />}

      <section className="border-b border-white/5 px-6 pb-8 pt-32">
        <div className="container mx-auto max-w-[1180px]">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[0.7rem] text-white/30">
            <Link href="/" className="transition-colors hover:text-white/60">Home</Link>
            <span>/</span>
            <Link href="/products" className="transition-colors hover:text-white/60">Products</Link>
            <span>/</span>
            <span className="text-white/50">{archive.label}</span>
          </nav>

          <p className="label mb-3">What We Make</p>
          <h1 className="font-display-serif text-[clamp(2.1rem,4.4vw,3.4rem)] leading-none text-white">
            {archive.h1}
          </h1>

          {/* One lead sentence above the shelf, the rest of the copy sits under
              the grid. The catalogue should open on products, not on prose —
              the words still ship in the HTML for crawlers either way. */}
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-white/50">{archive.intro[0]}</p>

          {archive.subs.length > 1 && (
            <ul className="mt-7 flex flex-wrap gap-2">
              {archive.subs.map((sub) => (
                <li key={sub.slug}>
                  <Link
                    href={`/products?cat=${sub.slug}`}
                    className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/65 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="px-6 py-10 pb-24">
        <div className="container mx-auto flex max-w-[1180px] flex-col gap-8 lg:flex-row">
          <CategorySidebar products={products} activeCat={archive.slug} />

          <div className="min-w-0 flex-1">
          <ArchiveBrowser
            products={browsable}
            page={page}
            pageSize={ARCHIVE_PAGE_SIZE}
            totalPages={totalPages}
            basePath={archive.path}
          />

          {archive.intro.length > 1 && (
            <div className="mt-14 border-t border-white/[0.07] pt-8">
              <p className="label mb-3">About this range</p>
              <div className="max-w-3xl space-y-3 text-[0.82rem] leading-relaxed text-white/45">
                {archive.intro.slice(1).map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 grid gap-6 border-t border-white/[0.07] pt-8 md:grid-cols-2">
            {archive.landing && (
              <div>
                <p className="label mb-3">How we make it</p>
                <Link
                  href={archive.landing.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
                >
                  {archive.landing.label}
                  <ArrowRight size={11} />
                </Link>
              </div>
            )}
            <div>
              <p className="label mb-3">Other shelves</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {siblings.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={entry.path}
                      className="inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {entry.label}
                      <ArrowRight size={10} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
