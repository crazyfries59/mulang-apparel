import Link from "next/link";
import { CATEGORIES, type Product } from "@/app/(site)/products/data";
import { categoryHref, isArchiveSlug } from "@/lib/seo/category-href";
import { categoryLabel, subLabel, catalogCopy } from "@/lib/i18n/catalog-copy";
import type { SiteLocale } from "@/lib/i18n/locales";

/** A category link under a language prefix. English keeps the bare path. */
const localizedHref = (locale: SiteLocale, slug: string): string => {
  if (locale === "en") return slug === "all" ? "/products" : categoryHref(slug);
  const base = slug === "all" ? "/products" : categoryHref(slug);
  return `/${locale}${base}`;
};

/**
 * The shelf list that runs down the left of the catalogue.
 *
 * Shared by /products (a client-side filter) and the three server-rendered
 * archives, so the navigation looks and behaves the same wherever a visitor
 * lands. The three shelves with their own URL link out to it; the eleven
 * smaller ones still filter in place.
 */
export default function CategorySidebar({
  products,
  activeCat,
  locale = "en",
}: {
  products: Product[];
  /** Category or sub-category slug currently on screen. */
  activeCat: string;
  locale?: SiteLocale;
}) {
  const copy = catalogCopy(locale);
  const counts: Record<string, number> = {};
  for (const category of CATEGORIES) {
    counts[category.slug] = products.filter((p) => p.cat === category.slug || p.sub === category.slug).length;
    for (const sub of category.subs ?? []) {
      counts[sub.slug] = products.filter((p) => p.cat === sub.slug || p.sub === sub.slug).length;
    }
  }

  /* Filtering in place keeps the scroll position; walking to an archive page
     starts at the top like any other navigation. */
  const keepsScroll = (slug: string) => slug === "all" || !isArchiveSlug(slug);

  const row = (slug: string, label: string, n: number) => {
    const active = activeCat === slug;
    return (
      <Link
        key={slug}
        href={localizedHref(locale, slug)}
        scroll={keepsScroll(slug) ? false : undefined}
        className={`flex w-full items-center justify-between py-2 text-sm transition-colors
          ${active ? "font-semibold text-violet-400" : "text-white/55 hover:text-white"}`}
      >
        <span>{label}</span>
        <span className={`text-xs ${active ? "text-violet-400/70" : "text-white/25"}`}>{n}</span>
      </Link>
    );
  };

  return (
    <aside className="hidden w-52 flex-shrink-0 lg:block">
      <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1">
        <p className="label mb-4">{copy?.ui.categories ?? "Categories"}</p>
        {row("all", copy?.ui.allProducts ?? "All Products", products.length)}
        <div className="my-2 h-px bg-white/8" />
        {CATEGORIES.map((category) => {
          const subActive = category.subs?.some((s) => s.slug === activeCat);
          const open = activeCat === category.slug || subActive;
          const catText = categoryLabel(locale, category.slug, category.label);
          return (
            <div key={category.slug}>
              {row(category.slug, catText, counts[category.slug] || 0)}
              {open && category.subs && (
                <div className="mb-1 ml-3 border-l border-white/10 pl-2">
                  {category.subs.map((sub) => {
                    const a = activeCat === sub.slug;
                    const subText = subLabel(locale, sub.slug, sub.label);
                    return (
                      <Link
                        key={sub.slug}
                        href={localizedHref(locale, sub.slug)}
                        scroll={keepsScroll(sub.slug) ? false : undefined}
                        className={`flex items-center justify-between py-1.5 text-[0.8rem] transition-colors
                          ${a ? "font-semibold text-violet-400" : "text-white/40 hover:text-white/80"}`}
                      >
                        <span>{subText}</span>
                        <span className={`text-[0.65rem] ${a ? "text-violet-400/70" : "text-white/20"}`}>
                          {counts[sub.slug] || 0}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
