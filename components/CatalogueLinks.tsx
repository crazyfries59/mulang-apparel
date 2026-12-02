import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, type Product } from "@/app/(site)/products/data";
import { CATEGORY_LANDING_LIST } from "@/lib/seo/category-landing";

/* Eight blocks from the headwear line, shown on the catalogue page because the
   accessories shelf only holds five SKUs. Server-rendered, so the pictures and
   their alt text reach the crawler instead of waiting on the client filter. */
const HEADWEAR_SHOTS = [
  { src: "/images/caps/cap-6panel-navy-script-embroidery-front.webp", alt: "Navy six-panel baseball cap with yellow script embroidery" },
  { src: "/images/caps/cap-trucker-teal-black-puff-embroidery-front.webp", alt: "Teal trucker cap with 3D puff embroidery and mesh back" },
  { src: "/images/caps/cap-snapback-black-white-puff-embroidery-front.webp", alt: "Black flat-brim snapback with white 3D puff lettering" },
  { src: "/images/caps/cap-blank-trucker-olive-mesh-back.webp", alt: "Blank olive six-panel cap with mesh back for private label" },
  { src: "/images/caps/cap-rhinestone-embroidery-black-front.webp", alt: "Black cap with rhinestone lettering on the front panel" },
  { src: "/images/caps/cap-5panel-cyan-patch-embroidery-front.webp", alt: "Cyan five-panel cap with a woven patch and chain-stitch script" },
  { src: "/images/caps/cap-bucket-orange-badges-front.webp", alt: "Orange custom bucket hat with embroidered badges" },
  { src: "/images/caps/cap-dad-washed-grey-front.webp", alt: "Washed grey dad cap with a low unstructured crown" },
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
export default function CatalogueLinks({ products }: { products: Product[] }) {
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.cat, (counts.get(product.cat) ?? 0) + 1);
  }

  return (
    <section className="border-t border-white/5 px-6 pb-24 pt-12">
      <div className="container mx-auto max-w-[1280px]">
        <h2 className="label mb-3">Browse by category</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-white/45">
          {products.length} ready-to-customize styles across {CATEGORIES.length} categories. Pick a shelf, or go
          straight to the manufacturing page for the category you are sourcing.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products?cat=${category.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/65 transition-colors hover:border-white/30 hover:text-white"
              >
                {category.label}
                <span className="font-mono text-[0.66rem] text-white/30">{counts.get(category.slug) ?? 0}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="label mb-4">Manufacturing guides</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {CATEGORY_LANDING_LIST.map((landing) => (
                <li key={landing.path}>
                  <Link
                    href={landing.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
                  >
                    {landing.keyword}
                    <ArrowRight size={11} />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/custom-streetwear-manufacturer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
                >
                  custom streetwear manufacturer
                  <ArrowRight size={11} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Headwear gets its own card: 5 accessories styles is a thin shelf, the
              landing page is where the cap and beanie content actually lives. */}
          <Link
            href="/custom-caps-manufacturer"
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-colors hover:border-violet-500/40"
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-violet-400">Headwear</p>
            <p className="mt-2 text-base font-semibold text-white">
              Custom caps, snapbacks, bucket hats and beanies
            </p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-white/45">
              Four headwear blocks from 100 pcs, with 3D puff embroidery, appliqué patches, flat embroidery and
              rhinestone work shown on the cuff.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-violet-300 group-hover:text-violet-200">
              See cap and hat manufacturing <ArrowRight size={11} />
            </span>
          </Link>
        </div>

        {/* Headwear strip — keeps the cap line visible on the catalogue page */}
        <Link href="/custom-caps-manufacturer" className="group mt-12 block">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="label">Headwear from the line</h2>
            <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-violet-300 group-hover:text-violet-200">
              Custom cap manufacturing <ArrowRight size={11} />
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
      </div>
    </section>
  );
}
