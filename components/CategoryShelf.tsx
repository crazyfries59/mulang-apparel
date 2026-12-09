import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublicProducts } from "@/lib/content/products";
import { oversizedFirst, toBrowseProduct } from "@/lib/products/specs";
import ProductCard from "@/components/ProductCard";
import { SITE_URL } from "@/lib/site";
import { localePath } from "@/lib/i18n/locales";
import {
  SHELF_SLUGS,
  shelfCopy,
  shelfPath,
  type ShelfSlug,
  type ShelfText,
} from "@/lib/i18n/shelf-copy";

/**
 * One category shelf, rendered for a non-English language.
 *
 * Deliberately not `ProductArchive`, which is the English archive: that
 * component prints its own chrome ("What We Make", "Other shelves", "Home ›
 * Products") and it would ship English headings on a German page. The German
 * and Arabic catalogue indexes are already plainer than /products — a
 * server-rendered wall instead of the client-side filter — so a shelf here is
 * the same wall, scoped to one category.
 *
 * No pagination: the German index lists all 331 styles on one page, and a shelf
 * that paged at 36 would be the only page in the language to do so. Page 1 of
 * the English archive therefore stays the hreflang twin, and it is a subset of
 * what this page shows rather than a different page.
 *
 * `products` is the whole published catalogue, not the shelf: the count line has
 * to be counted at request time, and CategorySidebar-style rails read siblings.
 */
export default async function CategoryShelf({
  locale,
  slug,
}: {
  locale: "de" | "ar";
  slug: ShelfSlug;
}) {
  const products = await getPublicProducts();
  const shelf = oversizedFirst(products.filter((product) => product.cat === slug));
  const browsable = shelf.map(toBrowseProduct);

  const { ui, shelves } = shelfCopy(locale);
  const text: ShelfText = shelves[slug];
  const base = localePath(locale, "/products");
  const canonical = shelfPath(locale, slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: text.h1,
      description: text.description,
      url: `${SITE_URL}${canonical}`,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", name: "Mulang Apparel", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}${localePath(locale, "/")}` },
        { "@type": "ListItem", position: 2, name: ui.products, item: `${SITE_URL}${base}` },
        { "@type": "ListItem", position: 3, name: text.label, item: `${SITE_URL}${canonical}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-28 pb-8 px-6 border-b border-white/5">
        <div className="max-w-[1180px] mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[0.7rem] text-white/30">
            <Link href={localePath(locale, "/")} className="transition-colors hover:text-white/60">
              {ui.home}
            </Link>
            <span>/</span>
            <Link href={base} className="transition-colors hover:text-white/60">
              {ui.products}
            </Link>
            <span>/</span>
            <span className="text-white/50">{text.label}</span>
          </nav>

          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
            {ui.eyebrow}
          </p>
          <h1 className="font-display-serif text-white text-[clamp(1.9rem,3.4vw,3.2rem)] leading-tight mb-5">
            {text.h1}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/55">{text.lead}</p>

          {text.subs && text.subs.length > 1 && (
            <ul className="mt-7 flex flex-wrap gap-2">
              {text.subs.map((sub) => (
                <li key={sub.sub}>
                  <Link
                    href={`${base}?sub=${sub.sub}`}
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

      <section className="px-6 py-10">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 mb-8 pb-6 border-b border-white/8 text-sm">
            <span className="text-white/45">
              <span className="text-white font-semibold">{browsable.length}</span> {ui.unit}
            </span>
            <span className="text-white/45">
              {ui.moq} <span className="text-white/70">{ui.moqValue}</span>
            </span>
            <span className="text-white/45">
              {ui.leadTime} <span className="text-white/70">{ui.leadTimeValue}</span>
            </span>
            <Link
              href={localePath(locale, "/contact")}
              className="ms-auto text-violet-400 hover:text-violet-300 font-medium"
            >
              {ui.quote}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
            {browsable.map((product) => (
              <ProductCard key={product.slug} product={product} hrefBase={base} />
            ))}
          </div>

          <div className="mt-14 border-t border-white/[0.07] pt-8">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
              {ui.aboutRange}
            </p>
            <div className="max-w-3xl space-y-3 text-[0.82rem] leading-relaxed text-white/45">
              {text.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-t border-white/[0.07] pt-8 md:grid-cols-2">
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
                {ui.otherShelves}
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {SHELF_SLUGS.filter((entry) => entry !== slug).map((entry) => (
                  <li key={entry}>
                    <Link
                      href={shelfPath(locale, entry)}
                      className="inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {shelves[entry].label}
                      <ArrowRight size={10} className="rtl:rotate-180" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
                {ui.catalogue}
              </p>
              <Link
                href={base}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
              >
                {ui.allModels}
                <ArrowRight size={11} className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
