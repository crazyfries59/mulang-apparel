"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ArrowRight, X } from "lucide-react";
import { CATEGORIES, type FilterKey, type Product } from "./data";
import { CATEGORY_LANDING_LIST } from "@/lib/seo/category-landing";
import { categoryHref, isArchiveSlug } from "@/lib/seo/category-href";
import CategorySidebar from "@/components/CategorySidebar";
import ProductCard from "@/components/ProductCard";
import SpecFilterPanel from "@/components/SpecFilterPanel";
import { applySpecs, buildAttrOptions, countActiveSpecs, matchesQuery, normalize, oversizedFirst } from "@/lib/products/specs";

/* The three shelves that own an archive page link out of /products; the eleven
   smaller ones filter in place, so scrolling is only suppressed for those. */
const catHref = (slug: string) => (slug === "all" ? "/products" : categoryHref(slug));
const keepsScroll = (slug: string) => slug === "all" || !isArchiveSlug(slug);

/* The spec grouping, matching and ordering lives in lib/products/specs so the
   archives narrow a shelf exactly the way the catalogue does. */

export default function ProductsView({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") ?? "all";
  const urlQuery = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(urlQuery);

  /* Keep the keyword in the URL so a refresh, a share or a "back" from a product
     page keeps the result the visitor was looking at. window.history is used on
     purpose: this must not kick off a router navigation per keystroke. */
  const syncQueryInUrl = (value: string) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (nextUrl === `${window.location.pathname}${window.location.search}`) return;
    // history.state carries the router payload: overwriting it with null breaks back/forward.
    window.history.replaceState(window.history.state, "", nextUrl);
  };

  /* A real navigation (navbar search, back button, external link) carries a new q. */
  useEffect(() => {
    setSearch((current) => (current.trim() === urlQuery.trim() ? current : urlQuery));
  }, [urlQuery]);

  /* Coming back from a product page the router may not report the q we mirrored
     into history, so trust the address bar once on mount. */
  useEffect(() => {
    const fromLocation = new URLSearchParams(window.location.search).get("q") ?? "";
    setSearch((current) => (current.trim() === fromLocation.trim() ? current : fromLocation));
  }, []);

  /* Picking a category is a fresh browse, not a filter inside the last search.
     Without this the old keyword kept filtering the new category (component stays
     mounted on client navigation), and the list looked frozen until a reload. */
  const previousCat = useRef(activeCat);
  useEffect(() => {
    if (previousCat.current === activeCat) return;
    previousCat.current = activeCat;
    // A navbar search lands here with a new keyword and no category: keep it.
    if (urlQuery.trim()) {
      setSearch(urlQuery);
      return;
    }
    setSearch("");
    syncQueryInUrl("");
  }, [activeCat, urlQuery]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    syncQueryInUrl(value);
  };


  /* Multi-dimensional filters are client-side only (option A): they never
     touch the URL, so no new indexable paths, no canonical/sitemap changes. */
  const [selectedAttrs, setSelectedAttrs] = useState<Partial<Record<FilterKey, string>>>({});
  const [filtersOpen, setFiltersOpen] = useState(false);

  /* Options are scoped to the active category, so each category shows only the
     specs that actually exist in it (e.g. Hoodies -> Fleece / French Terry). */
  const catProducts = useMemo(
    () =>
      oversizedFirst(
        activeCat === "all" ? products : products.filter(p => p.cat === activeCat || p.sub === activeCat),
      ),
    [activeCat, products],
  );

  const attrOptions = useMemo(() => buildAttrOptions(catProducts), [catProducts]);

  const filtered = useMemo(() => {
    let list = catProducts;
    const q = search.trim().toLowerCase();
    if (q) {
      const nq = normalize(q);
      list = list.filter(p => matchesQuery(p, q, nq));
    }
    return applySpecs(list, selectedAttrs, attrOptions) as Product[];
  }, [catProducts, search, selectedAttrs, attrOptions]);

  const toggleAttr = (key: FilterKey, value: string) =>
    setSelectedAttrs(prev => {
      const next = { ...prev };
      if (next[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });
  /* Only count choices the current category actually offers, so the badge never
     claims an active filter the grid is not applying. */
  const activeAttrCount = countActiveSpecs(selectedAttrs, attrOptions);

  /* A spec chosen in one category rarely applies to another; reset on category change. */
  useEffect(() => {
    setSelectedAttrs({});
  }, [activeCat]);


  return (
    <>
      {/* ── Page header ── */}
      <section className="pt-32 pb-8 px-6 border-b border-white/5">
        <div className="container max-w-[1180px] mx-auto">
          <AnimatedSection>
            <p className="label mb-3">What We Make</p>
            <h1 className="font-display-serif text-white text-[clamp(2.2rem,5vw,4rem)] leading-none">
              Products
            </h1>
            <p className="text-white/45 text-sm leading-relaxed max-w-2xl mt-5">
              {products.length} ready-to-customize styles across {CATEGORIES.length} categories. Every style can ship
              blank, carry your logo, or be re-cut in your own fit and fabric. Manufacturing detail for our two
              biggest categories:
            </p>
            <div className="flex flex-wrap gap-2.5 mt-5">
              {CATEGORY_LANDING_LIST.map((landing) => (
                <Link
                  key={landing.path}
                  href={landing.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-violet-500/25 bg-violet-500/[0.07] text-violet-300 text-[0.7rem] font-semibold tracking-wide hover:border-violet-500/50 hover:text-violet-200 transition-colors"
                >
                  {landing.keyword} <ArrowRight size={10} />
                </Link>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 py-8 pb-24">
        <div className="container max-w-[1180px] mx-auto flex flex-col lg:flex-row gap-8">

          {/* ── Sidebar (desktop) ── */}
          <CategorySidebar products={products} activeCat={activeCat} />

          {/* ── Main ── */}
          <div className="flex-1 min-w-0">
            {/* count + search */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-white/40 text-sm">
                <span className="text-white font-semibold">{filtered.length}</span> products
              </p>
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="text" placeholder="Style no. or name..."
                  aria-label="Search products by style number or name"
                  value={search} onChange={e => handleSearchChange(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-full pl-9 pr-8 py-2 text-xs text-white placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 w-52 sm:w-64 transition-all"
                />
                {search && (
                  <button
                    type="button" onClick={() => handleSearchChange("")} aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>

            {/* attribute filters — client-side only, no URL changes */}
            <SpecFilterPanel
              options={attrOptions}
              selected={selectedAttrs}
              activeCount={activeAttrCount}
              open={filtersOpen}
              onToggle={() => setFiltersOpen(o => !o)}
              onToggleField={toggleAttr}
              onClearField={(key) => setSelectedAttrs(prev => { const n = { ...prev }; delete n[key]; return n; })}
              onClear={() => setSelectedAttrs({})}
            />

            {/* mobile category chips */}
            <div className="lg:hidden flex gap-1.5 overflow-x-auto pb-3 mb-4 -mx-1 px-1">
              {[["all", "All"], ...CATEGORIES.map(c => [c.slug, c.label] as const)].map(([slug, label]) => (
                <Link key={slug} href={catHref(slug)} scroll={keepsScroll(slug) ? false : undefined}
                  className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-[0.62rem] tracking-widest uppercase font-semibold transition-all ${
                    activeCat === slug ? "bg-white text-black" : "border border-white/10 text-white/40"
                  }`}>
                  {label}
                </Link>
              ))}
            </div>

            {/* grid */}
            <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
              <AnimatePresence>
                {filtered.map((p, i) => (
                  <motion.div key={p.slug} layout
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 0.25, delay: i * 0.03 }}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-24">
                <p className="text-white/25 text-sm">
                  No products found.{" "}
                  <Link href="/products" onClick={() => handleSearchChange("")} className="text-violet-400 hover:text-violet-300">
                    Clear filters
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
