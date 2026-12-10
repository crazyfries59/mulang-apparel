import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getPublicProducts } from "@/lib/content/products";
import { normalize } from "@/lib/products/specs";
import ProductsView from "@/app/(site)/products/ProductsView";
import CatalogueLinks from "@/components/CatalogueLinks";
import { alternatesFor } from "@/lib/i18n/locales";
import { SHELF_SLUGS, shelfCopy, shelfPath } from "@/lib/i18n/shelf-copy";

/**
 * The German catalogue index.
 *
 * Now runs the same filter grid as the English /products — the category sidebar,
 * the "filter by specs" panel and the search box — with the copy translated and
 * the style names left in English (they are the search term a buyer types). The
 * long German intro and the three shelf links stay above the grid so the page
 * keeps its German framing and the shelves keep their inbound links.
 *
 * It still honours ?sub= and ?fit= (the German landing pages link to filtered
 * views); the client grid reads them back so the filter the landing page
 * promised is the one the visitor sees.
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

export default async function GermanProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ sub?: string; fit?: string }>;
}) {
  const { sub, fit } = await searchParams;
  const products = await getPublicProducts();
  const ui = shelfCopy("de").ui;

  const activeLabel = sub ? SUB_LABELS[sub] : fit ? FIT_LABELS[normalize(fit)] : undefined;

  const header = (
    <section className="pt-28 pb-8 px-6 border-b border-white/5">
      <div className="max-w-[1180px] mx-auto">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
          {ui.eyebrow}
        </p>
        <h1 className="font-display-serif text-white text-[clamp(1.9rem,3.4vw,3rem)] leading-tight mb-6">
          {activeLabel ?? ui.products}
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
            <span className="text-white font-semibold">{products.length}</span> {ui.unit}
          </span>
          <span className="text-white/45">
            {ui.moq} <span className="text-white/70">{ui.moqValue}</span>
          </span>
          <span className="text-white/45">
            {ui.leadTime} <span className="text-white/70">{ui.leadTimeValue}</span>
          </span>
          <Link href="/de/contact" className="ms-auto text-violet-400 hover:text-violet-300 font-medium">
            {ui.quote}
          </Link>
        </div>

        {/* The three shelves with a page of their own. Without this rail the
            only link into them is the language switcher, and a page reachable
            from one place is a page Google reads once. */}
        <div className="flex flex-wrap items-center gap-2">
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
      </div>
    </section>
  );

  return (
    <>
      <Suspense
        fallback={<div className="pt-32 px-6 text-white/30 text-sm">Wird geladen…</div>}
      >
        <ProductsView products={products} locale="de" header={header} />
      </Suspense>
      <CatalogueLinks products={products} locale="de" />
    </>
  );
}
