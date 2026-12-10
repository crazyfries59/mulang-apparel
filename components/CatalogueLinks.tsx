import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { CATEGORIES, catLabel, nameWithoutSku, type Product } from "@/app/(site)/products/data";
import { CATEGORY_LANDING_LIST } from "@/lib/seo/category-landing";
import { categoryHref } from "@/lib/seo/category-href";
import { catalogCopy, categoryLabel, subLabel, landingLabel } from "@/lib/i18n/catalog-copy";
import { isLandingPath, localesForLanding } from "@/lib/i18n/landing-pages";
import type { SiteLocale } from "@/lib/i18n/locales";

/* Eight blocks from the headwear line, shown on the catalogue page because the
   accessories shelf only holds five SKUs. Server-rendered, so the pictures and
   their alt text reach the crawler instead of waiting on the client filter. */
const HEADWEAR_SHOTS = [
  { src: "/images/caps/cap-6panel-navy-script-embroidery-front.webp", alt: "Navy six-panel baseball cap with yellow script embroidery" },
  { src: "/images/caps/cap-trucker-teal-black-puff-embroidery-front.webp", alt: "Teal trucker cap with 3D puff embroidery and mesh back" },
  { src: "/images/caps/cap-snapback-black-white-puff-embroidery-front.webp", alt: "Black flat-brim snapback with white 3D puff lettering" },
  { src: "/images/caps/cap-blank-trucker-olive-mesh-back.webp", alt: "Blank olive six-panel cap with mesh back for private label" },
  { src: "/images/caps/cap-rhinestone-embroidery-black-front.webp", alt: "Black cap with rhinestone lettering on the front panel" },
  { src: "/images/caps/cap-bucket-hat-front.webp", alt: "Orange bucket hat with a short downturned brim" },
  { src: "/images/caps/cap-bucket-orange-badges-front.webp", alt: "Orange custom bucket hat with embroidered badges" },
  { src: "/images/caps/cap-beanie-rib-knit-smiley-embroidery-front.webp", alt: "Blue rib-knit beanie with a flat embroidered smiley on the cuff" },
];

/**
 * Server-rendered category + landing-page links under the catalogue grid.
 *
 * ProductsView is a client component (it reads useSearchParams for filtering), so
 * the category sidebar and the product cards inside it never reach the HTML that
 * a crawler gets first. This block is rendered on the server and puts every
 * category URL and the manufacturing landing pages into the document itself, so
 * /products actually links out instead of relying on the sitemap alone.
 */
export default function CatalogueLinks({
  products,
  locale = "en",
}: {
  products: Product[];
  locale?: SiteLocale;
}) {
  const copy = catalogCopy(locale);
  const t = copy?.ui;
  const localized = (path: string) => (locale === "en" ? path : `/${locale}${path}`);
  /* Arabic has no cap landing page, so its headwear card points at the
     accessories shelf instead of a 404. */
  const capsHref =
    locale === "ar" ? "/ar/products?cat=accessories" : localized("/custom-caps-manufacturer");
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.cat, (counts.get(product.cat) ?? 0) + 1);
  }

  /* Every style, grouped by shelf and then by sub-category. The product cards
     live in ProductsView, a client component, so without this block the HTML
     that a crawler receives first is a catalogue page holding 331 products and
     zero links to any of them. */
  const groups = CATEGORIES.map((category) => {
    const items = products.filter((product) => product.cat === category.slug);
    const subs = new Map<string, Product[]>();
    for (const item of items) {
      const key = item.sub || "";
      const bucket = subs.get(key);
      if (bucket) bucket.push(item);
      else subs.set(key, [item]);
    }
    return { slug: category.slug, label: category.label, items, subs };
  }).filter((group) => group.items.length > 0);

  /* A style whose `cat` is missing from the shelf list still needs a link. */
  const shelfSlugs = new Set(CATEGORIES.map((category) => category.slug));
  const orphans = products.filter((product) => !shelfSlugs.has(product.cat));

  const styleLink = (product: Product) => (
    <li key={product.slug}>
      <Link
        href={localized(`/products/${product.slug}`)}
        className="flex items-baseline justify-between gap-2 text-[0.78rem] leading-snug text-white/50 transition-colors hover:text-violet-300"
      >
        <span>{nameWithoutSku(product)}</span>
        {product.gsm !== "—" && (
          <span className="shrink-0 font-mono text-[0.62rem] text-white/25">{product.gsm}</span>
        )}
      </Link>
    </li>
  );

  return (
    <section className="border-t border-white/5 px-6 pb-24 pt-12">
      <div className="container mx-auto max-w-[1180px]">
        <h2 className="label mb-3">{t?.browseByCategory ?? "Browse by category"}</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-white/45">
          {t
            ? t.browseIntro(products.length, CATEGORIES.length)
            : `${products.length} ready-to-customize styles across ${CATEGORIES.length} categories. Pick a shelf, or go
          straight to the manufacturing page for the category you are sourcing.`}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={localized(categoryHref(category.slug))}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/65 transition-colors hover:border-white/30 hover:text-white"
              >
                {categoryLabel(locale, category.slug, category.label)}
                <span className="font-mono text-[0.66rem] text-white/30">{counts.get(category.slug) ?? 0}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="label mb-4">{t?.manufacturingGuides ?? "Manufacturing guides"}</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {CATEGORY_LANDING_LIST
                .filter((landing) => locale === "en" || (isLandingPath(landing.path) && localesForLanding(landing.path).includes(locale)))
                .map((landing) => (
                  <li key={landing.path}>
                    <Link
                      href={localized(landing.path)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
                    >
                      {landingLabel(locale, landing.path, landing.keyword)}
                      <ArrowRight size={11} className={locale === "ar" ? "rotate-180" : ""} />
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href={localized("/custom-streetwear-manufacturer")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
                >
                  {locale === "de" ? "Streetwear-Fertigung nach Maß" : locale === "ar" ? "تصنيع أزياء الشارع حسب الطلب" : "custom streetwear manufacturer"}
                  <ArrowRight size={11} className={locale === "ar" ? "rotate-180" : ""} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Headwear gets its own card: 5 accessories styles is a thin shelf, the
              landing page is where the cap and beanie content actually lives. */}
          <Link
            href={capsHref}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-colors hover:border-violet-500/40"
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-violet-400">
              {t?.headwear ?? "Headwear"}
            </p>
            <p className="mt-2 text-base font-semibold text-white">
              {t?.headwearTitle ?? "Custom caps, snapbacks, bucket hats and beanies"}
            </p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-white/45">
              {t?.headwearBody ??
                "Four headwear blocks from 100 pcs, with 3D puff embroidery, appliqué patches, flat embroidery and rhinestone work shown on the cuff."}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-violet-300 group-hover:text-violet-200">
              {t?.headwearLink ?? "See cap and hat manufacturing"}{" "}
              <ArrowRight size={11} className={locale === "ar" ? "rotate-180" : ""} />
            </span>
          </Link>
        </div>

        {/* Headwear strip — keeps the cap line visible on the catalogue page */}
        <Link href={capsHref} className="group mt-12 block">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="label">{t?.headwearStrip ?? "Headwear from the line"}</h2>
            <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-violet-300 group-hover:text-violet-200">
              {t?.headwearStripLink ?? "Custom cap manufacturing"}{" "}
              <ArrowRight size={11} className={locale === "ar" ? "rotate-180" : ""} />
            </span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 md:grid-cols-8">
            {HEADWEAR_SHOTS.map((shot) => (
              <div
                key={shot.src}
                className="relative aspect-square overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.03]"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 768px) 25vw, 12vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </Link>

        {/* ── Full style index ──────────────────────────────────────────
            Collapsed by default so the page still reads as a catalogue, but the
            links sit in the HTML whether or not a browser opens them. */}
        <section className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="label">{t?.allStyles ?? "All styles"}</h2>
            <span className="font-mono text-[0.68rem] text-white/30">
              {t ? t.allStylesCount(products.length) : `${products.length} styles`}
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/45">
            {t?.allStylesIntro ??
              "Every style in the line, grouped by category. Each link opens the style page with fabric weight, size range, MOQ and lead time."}
          </p>

          <div className="mt-6 border-t border-white/[0.07]">
            {groups.map((group) => (
              <details key={group.slug} className="group border-b border-white/[0.07]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="text-[0.9rem] font-semibold text-white/80 transition-colors group-hover:text-white">
                    {categoryLabel(locale, group.slug, group.label)}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.68rem] text-white/30">{group.items.length}</span>
                    <ChevronDown
                      size={14}
                      className="text-white/25 transition-transform group-open:rotate-180"
                    />
                  </span>
                </summary>

                <div className="pb-5">
                  {Array.from(group.subs.entries()).map(([sub, list]) => (
                    <div key={sub || "all"} className="mt-1 first:mt-0">
                      {sub && group.subs.size > 1 && (
                        <p className="mb-1.5 mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-white/25">
                          {subLabel(locale, sub, catLabel(sub))}
                        </p>
                      )}
                      <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                        {list.map(styleLink)}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}

            {orphans.length > 0 && (
              <details className="group border-b border-white/[0.07]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="text-[0.9rem] font-semibold text-white/80 transition-colors group-hover:text-white">
                    {t?.moreStyles ?? "More styles"}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.68rem] text-white/30">{orphans.length}</span>
                    <ChevronDown
                      size={14}
                      className="text-white/25 transition-transform group-open:rotate-180"
                    />
                  </span>
                </summary>
                <ul className="grid gap-x-6 gap-y-1.5 pb-5 sm:grid-cols-2 lg:grid-cols-3">
                  {orphans.map(styleLink)}
                </ul>
              </details>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
