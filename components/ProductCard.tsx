import Link from "next/link";
import Image from "next/image";
import { nameWithoutSku } from "@/app/(site)/products/data";
import type { BrowseProduct } from "@/lib/products/specs";

const badgeColor = (badge: string) =>
  badge === "Best Seller" ? "bg-red-500" : badge === "New" ? "bg-violet-500" : "bg-emerald-500";

/**
 * One card in the product grid, shared by /products and the three archives.
 *
 * The proportions follow the catalogue photography: a 4:5 portrait crop in a
 * card that owns its own padding, so the picture reads at a comfortable size
 * three across instead of four thin columns. Style number, name and price sit
 * inside the card rather than floating under the image.
 */
export default function ProductCard({
  product,
  sizes = "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 33vw",
}: {
  product: BrowseProduct;
  sizes?: string;
}) {
  /* The five headwear pages have no style number, and their derived id reads
     "#Custom" — better to print nothing than a non-code. */
  const code = (product.sku ?? product.id).replace(/^#+\s*/, "");
  const showCode = /\d/.test(code);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.055]"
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
          <span className="absolute left-2.5 top-2.5 rounded bg-black/85 px-2 py-0.5 text-[0.6rem] font-bold tracking-wider text-white backdrop-blur-sm">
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
        {showCode && <p className="mb-1 font-mono text-[0.68rem] font-bold text-violet-400">#{code}</p>}
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 flex-1 text-[0.8rem] font-semibold leading-snug text-white/85 transition-colors group-hover:text-white">
            {nameWithoutSku(product)}
          </p>
          <p className="mt-0.5 shrink-0 whitespace-nowrap text-[0.85rem] font-bold text-white">{product.price}</p>
        </div>
      </div>
    </Link>
  );
}
