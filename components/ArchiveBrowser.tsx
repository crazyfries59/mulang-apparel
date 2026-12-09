"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { FilterKey } from "@/app/(site)/products/data";
import ProductCard from "@/components/ProductCard";
import SpecFilterPanel from "@/components/SpecFilterPanel";
import {
  applySpecs,
  buildAttrOptions,
  countActiveSpecs,
  matchesQuery,
  normalize,
  type BrowseProduct,
} from "@/lib/products/specs";

/**
 * Search, spec filters and the card grid for one category archive.
 *
 * The first page is the one that gets rendered on the server, which is what
 * crawlers and the canonical URL see. Filtering and searching happen on the
 * client over the whole shelf, so narrowing never costs a round trip and never
 * creates a new URL that would need its own canonical.
 */
export default function ArchiveBrowser({
  products,
  page,
  pageSize,
  totalPages,
  basePath,
}: {
  products: BrowseProduct[];
  page: number;
  pageSize: number;
  totalPages: number;
  basePath: string;
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Partial<Record<FilterKey, string>>>({});
  const [filtersOpen, setFiltersOpen] = useState(false);

  const options = useMemo(() => buildAttrOptions(products), [products]);

  const filtered = useMemo(() => {
    let list = products;
    const q = search.trim().toLowerCase();
    if (q) {
      const nq = normalize(q);
      list = list.filter((product) => matchesQuery(product, q, nq));
    }
    return applySpecs(list, selected, options);
  }, [products, search, selected, options]);

  const activeCount = countActiveSpecs(selected, options);
  const narrowing = search.trim() !== "" || activeCount > 0;

  /* Unfiltered, the page shows its own slice so the HTML matches the canonical
     URL. Filtered, everything that matches is shown at once: the point of
     narrowing is to remove the paging, not to add a second one. */
  const visible = narrowing
    ? filtered
    : products.slice((page - 1) * pageSize, page * pageSize);

  const toggleField = (key: FilterKey, value: string) =>
    setSelected((prev) => {
      const next = { ...prev };
      if (next[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });

  const clearField = (key: FilterKey) =>
    setSelected((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-white/40">
          <span className="font-semibold text-white">{visible.length}</span> {narrowing ? "matching" : ""} styles
          {!narrowing && totalPages > 1 && (
            <span className="text-white/30">
              {" "}
              · page {page} of {totalPages}
            </span>
          )}
        </p>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Style no. or name..."
              aria-label="Search this category by style number or name"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-52 rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-8 text-xs text-white transition-all placeholder:text-white/25 focus:border-violet-500/50 focus:outline-none sm:w-64"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <Link
            href="/products"
            className="hidden text-[0.78rem] font-semibold text-violet-300 transition-colors hover:text-violet-200 sm:inline"
          >
            Full catalogue
          </Link>
        </div>
      </div>

      <SpecFilterPanel
        options={options}
        selected={selected}
        activeCount={activeCount}
        open={filtersOpen}
        onToggle={() => setFiltersOpen((open) => !open)}
        onToggleField={toggleField}
        onClearField={clearField}
        onClear={() => setSelected({})}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-sm text-white/25">
            Nothing on this shelf matches.{" "}
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelected({});
              }}
              className="text-violet-400 transition-colors hover:text-violet-300"
            >
              Clear filters
            </button>
          </p>
        </div>
      )}

      {!narrowing && totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={page === 2 ? basePath : `${basePath}/page/${page - 1}`}
              className="rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/60 transition-colors hover:border-white/30 hover:text-white"
            >
              Previous
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
            <Link
              key={number}
              href={number === 1 ? basePath : `${basePath}/page/${number}`}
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
              href={`${basePath}/page/${page + 1}`}
              className="rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/60 transition-colors hover:border-white/30 hover:text-white"
            >
              Next
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
