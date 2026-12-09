import Link from "next/link";
import Image from "next/image";
import { nameWithoutSku } from "@/app/(site)/products/data";
import type { BrowseProduct } from "@/lib/products/specs";

const badgeColor = (badge: string) =>
  badge === "Best Seller" ? "bg-red-500" : badge === "New" ? "bg-violet-500" : "bg-emerald-500";

/**
 * One card in the product grid, shared by /products and the three archives.
 *
 * Proportions and type scale follow the reference catalogue we benchmark
 * against: a 4:5 portrait crop, three across inside a 1180px column, roughly
 * 307px per card, style number at 11px, name at 13px clamped to two lines and
 * the price right-aligned on the name's first line. Hover is a quiet lift and
 * a soft shadow rather than a colour change, so a wall of 300 cards stays calm.
 */
export default function ProductCard({
  product,
  sizes = "(max-width: 767px) 50vw, 33vw",
  hrefBase = "/products",
}: {
  product: BrowseProduct;
  sizes?: string;
  /** Locale-aware detail path prefix. English pages leave it at the default. */
  hrefBase?: string;
}) {
  /* The five headwear pages have no style number, and their derived id reads
     "#Custom" — better to print nothing than a non-code. */
  const code = (product.sku ?? product.id).replace(/^#+\s*/, "");
  const showCode = /\d/.test(code);

  return (
    <Link
      href={`${hrefBase}/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.12] hover:shadow-[0_10px_34px_rgba(0,0,0,0.45)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#151515]">
        {product.img ? (
          <Image
            src={product.img}
            alt={nameWithoutSku(product)}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        {product.gsm !== "—" && (
          <span className="absolute left-2.5 top-2.5 rounded bg-[#1a1a1a]/90 px-2 py-0.5 text-[0.63rem] font-bold tracking-wider text-white backdrop-blur-sm">
            {product.gsm}
          </span>
        )}
        {product.badge && (
          <span
            className={`absolute right-2.5 top-2.5 rounded px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-wider text-white ${badgeColor(
              product.badge,
            )}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="px-3 pb-3 pt-2.5">
        {showCode && <p className="mb-1 text-[0.69rem] font-bold text-violet-400">#{code}</p>}
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 flex-1 text-[0.81rem] font-bold leading-snug text-white/90 transition-colors group-hover:text-white">
            {nameWithoutSku(product)}
          </p>
          <p className="mt-0.5 shrink-0 whitespace-nowrap text-[0.87rem] font-bold text-white">{product.price}</p>
        </div>
      </div>
    </Link>
  );
}
