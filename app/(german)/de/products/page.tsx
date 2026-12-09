import type { Metadata } from "next";
import Link from "next/link";
import { getPublicProducts } from "@/lib/content/products";
import { normalize, toBrowseProduct, oversizedFirst, type BrowseProduct } from "@/lib/products/specs";
import ProductCard from "@/components/ProductCard";
import { alternatesFor } from "@/lib/i18n/locales";
import { SHELF_SLUGS, shelfCopy, shelfPath } from "@/lib/i18n/shelf-copy";

/**
 * The German catalogue index.
 *
 * Deliberately plain next to the English /products: a server-rendered wall of
 * style links with the German copy above it. The filter panel and the three
 * archive shelves land in the second batch — what matters for indexing is that
 * 331 German product URLs are one hop from a page Google can reach, because a
 * product page nothing links to stays "Discovered — currently not indexed" no
 * matter how good its text is.
 *
 * It does honour ?sub= and ?fit=, because the German landing pages link to
 * filtered views ("alle Oversized-Modelle"). A landing page that promises a
 * filtered shelf and then shows all 331 is the kind of mismatch that reads as
 * a doorway page, so the filter is real or it is not linked.
 */
export const revalidate = 600;

const TITLE = "Produkte – 331 Modelle für Auftragsfertigung | Mulang Apparel";
const DESCRIPTION =
  "331 Modelle aus eigener Fertigung: T-Shirts, Hoodies, Sweatpants und Shorts von 145 bis 500 g/m². Mindestmenge ab 50 Stück, Muster und Angebot auf Anfrage.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/de/products", languages: alternatesFor("/products") },
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "de_DE" },
};

const INTRO = [
  "331 Modelle, alle aus eigener Fertigung in Guangzhou – kein Händlerkatalog. T-Shirts, Hoodies, Sweatpants, Shorts und Kopfbedeckungen, von 145 g/m² Baumwolle bis 500 g/m² Polar-Fleece.",
  "Jedes Modell lässt sich ändern: Rumpfbreite, Drop-Shoulder, Kragenrippe, Ärmellänge, Nahtdichte am Saum. Das Stoffgewicht entscheidet zuerst, weil es festlegt, wie ein Stück fällt, bevor irgendein Druck darauf kommt.",
  "Jedes Modell führt zu einer eigenen Seite mit gemessener Spezifikation, Größenlauf, Mindestmenge und Produktionszeit. Die angezeigten Preise gelten pro Stück in der Staffel ab 50 Stück.",
];

/** German labels for the two filter keys the landing pages link with. */
const SUB_LABELS: Record<string, string> = {
  "short-sleeve": "Kurzarm-T-Shirts",
  "long-sleeve": "Langarm-Shirts",
  polo: "Polos",
  "tank-top": "Achselshirts",
  "pullover-hoodie": "Hoodies",
  "crewneck-sweatshirt": "Sweatshirts",
  "zip-up-hoodie": "Zip-Hoodies",
  sweatpants: "Sweathosen",
  shorts: "Shorts",
};

const FIT_LABELS: Record<string, string> = {
  oversized: "Oversized",
  boxy: "Boxy",
  regular: "Regular Fit",
  slim: "Slim Fit",
  crop: "Cropped",
  raglan: "Raglan",
};

const matchesFit = (product: BrowseProduct, fit: string) => {
  const wanted = normalize(fit);
  return (product.attrs?.fit ?? []).some((value) => normalize(String(value)) === wanted);
};

export default async function GermanProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ sub?: string; fit?: string }>;
}) {
  const { sub, fit } = await searchParams;
  const products = await getPublicProducts();
  const all = oversizedFirst(products.map(toBrowseProduct));

  const filtered = all
    .filter((product) => (sub ? product.sub === sub : true))
    .filter((product) => (fit ? matchesFit(product, fit) : true));

  const activeLabel = sub ? SUB_LABELS[sub] : fit ? FIT_LABELS[normalize(fit)] : undefined;
  /* An unknown key returns the full catalogue rather than an empty page — a
     stale inbound link should still land on something a buyer can use. */
  const list = filtered.length ? filtered : all;

  return (
    <section className="pt-28 pb-24 px-6">
      <div className="max-w-[1180px] mx-auto">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
          Sortiment
        </p>
        <h1 className="font-display-serif text-white text-[clamp(1.9rem,3.4vw,3rem)] leading-tight mb-6">
          {activeLabel && list !== all ? activeLabel : "Produkte"}
        </h1>

        <div className="max-w-[820px] space-y-3 mb-10">
          {INTRO.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-sm leading-relaxed text-white/55">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 mb-8 pb-6 border-b border-white/8 text-sm">
          <span className="text-white/45">
            <span className="text-white font-semibold">{list.length}</span> Modelle
          </span>
          <span className="text-white/45">
            Mindestmenge <span className="text-white/70">ab 50 Stück</span>
          </span>
          <span className="text-white/45">
            Produktionszeit <span className="text-white/70">21–30 Tage</span>
          </span>
          {list !== all && (
            <Link href="/de/products" className="text-violet-400 hover:text-violet-300 font-medium">
              Filter zurücksetzen
            </Link>
          )}
          <Link href="/de/contact" className="ml-auto text-violet-400 hover:text-violet-300 font-medium">
            Angebot anfragen
          </Link>
        </div>

        {/* The three shelves with a page of their own. Without this rail the
            only link into them is the language switcher, and a page reachable
            from one place is a page Google reads once. */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {SHELF_SLUGS.map((shelf) => (
            <Link
              key={shelf}
              href={shelfPath("de", shelf)}
              className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/65 transition-colors hover:border-white/30 hover:text-white"
            >
              {shelfCopy("de").shelves[shelf].label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} hrefBase="/de/products" />
          ))}
        </div>
      </div>
    </section>
  );
}
