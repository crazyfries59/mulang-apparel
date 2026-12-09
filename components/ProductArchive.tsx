import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { nameWithoutSku, type Product } from "@/app/(site)/products/data";
import { SITE_URL } from "@/lib/site";
import CategorySidebar from "@/components/CategorySidebar";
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
    alternates: { canonical },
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
  const shelf = products.filter((product) => product.cat === archive.slug);
  const totalPages = archivePageCount(shelf.length);
  const start = (page - 1) * ARCHIVE_PAGE_SIZE;
  const items = shelf.slice(start, start + ARCHIVE_PAGE_SIZE);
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
        <div className="container mx-auto max-w-[1280px]">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[0.7rem] text-white/30">
            <Link href="/" className="transition-colors hover:text-white/60">Home</Link>
            <span>/</span>
            <Link href="/products" className="transition-colors hover:text-white/60">Products</Link>
            <span>/</span>
            <span className="text-white/50">{archive.label}</span>
          </nav>

          <p className="label mb-3">What We Make</p>
          <h1 className="font-display-serif text-[clamp(2.2rem,5vw,4rem)] leading-none text-white">
            {archive.h1}
          </h1>

          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-white/50">
            {archive.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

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
        <div className="container mx-auto flex max-w-[1280px] flex-col gap-8 lg:flex-row">
          <CategorySidebar products={products} activeCat={archive.slug} />

          <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-sm text-white/40">
              <span className="font-semibold text-white">{shelf.length}</span> styles
              {totalPages > 1 && (
                <span className="text-white/30">
                  {" "}
                  · page {page} of {totalPages}
                </span>
              )}
            </p>
            <Link
              href="/products"
              className="text-[0.78rem] font-semibold text-violet-300 transition-colors hover:text-violet-200"
            >
              Browse the full catalogue
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="group block">
                <div className="relative mb-3 aspect-[3/4] overflow-hidden rounded-xl bg-[#141414]">
                  {product.img ? (
                    <Image
                      src={product.img}
                      alt={nameWithoutSku(product)}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  {product.gsm !== "—" && (
                    <span className="absolute left-3 top-3 rounded-md bg-black/85 px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-white backdrop-blur-sm">
                      {product.gsm}
                    </span>
                  )}
                </div>
                <p className="mb-1 font-mono text-[0.7rem] font-semibold text-violet-400">{product.id}</p>
                <div className="flex items-start justify-between gap-2">
                  <p className="line-clamp-2 text-sm leading-snug text-white/85 transition-colors group-hover:text-white">
                    {nameWithoutSku(product)}
                  </p>
                  <p className="whitespace-nowrap text-sm font-semibold text-white">{product.price}</p>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2">
              {page > 1 && (
                <Link
                  href={archivePageHref(archive, page - 1)}
                  className="rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <Link
                  key={number}
                  href={archivePageHref(archive, number)}
                  aria-current={number === page ? "page" : undefined}
                  className={
                    number === page
                      ? "rounded-full bg-white px-4 py-2 text-[0.78rem] font-semibold text-black"
                      : "rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/60 transition-colors hover:border-white/30 hover:text-white"
                  }
                >
                  {number}
                </Link>
              ))}
              {page < totalPages && (
                <Link
                  href={archivePageHref(archive, page + 1)}
                  className="rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  Next
                </Link>
              )}
            </nav>
          )}

          <div className="mt-14 grid gap-6 border-t border-white/[0.07] pt-8 md:grid-cols-2">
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
