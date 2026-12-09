import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProduct, getPublicProducts } from "@/lib/content/products";
import ProductDetailClient from "@/app/(site)/products/[slug]/ProductDetailClient";
import CapEditorial from "@/components/CapEditorial";
import { capCopyFor } from "@/lib/content/cap-copy";
import { SITE_URL } from "@/lib/site";
import { buildProductSpecLine } from "@/lib/seo/product-copy";
import { alternatesFor } from "@/lib/i18n/locales";

/**
 * German product detail page.
 *
 * Same record, same layout, different words: the body copy comes from
 * lib/seo/narrative/de.ts and the labels from the German interface dictionary.
 * Only pages that exist under /de are listed in the sitemap (see lib/seo/rollout),
 * so this route prerenders all of them and the sitemap decides what is public.
 */
const SHIP_TO = ["US", "CA", "GB", "DE", "FR", "NL", "ES", "IT", "AU"];
const BULK_HANDLING = { minValue: 21, maxValue: 30, unitCode: "DAY" };
const BULK_TRANSIT = { minValue: 7, maxValue: 40, unitCode: "DAY" };

export const revalidate = 600;

export async function generateStaticParams() {
  const products = await getPublicProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPublicProduct(slug);
  if (!p) notFound();

  /* The style name is the catalogue's own English string — it is the search term
     a German buyer types when they are matching a piece they already have, so it
     is kept intact and the German framing goes around it. */
  const title = `${p.name} – Fertigung ab ${p.moq} | Mulang Apparel`;
  const description = `${p.name}. ${buildProductSpecLine(p) || ""} Mindestmenge ${p.moq}, Produktionszeit ${p.lead}. Muster und Angebot auf Anfrage.`.replace(/\s+/g, " ").trim();

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/de/products/${p.slug}`,
      languages: alternatesFor(`/products/${p.slug}`, ["de", "ar"]),
    },
    openGraph: {
      title,
      description,
      locale: "de_DE",
      images: p.img ? [{ url: p.img }] : undefined,
    },
  };
}

export default async function GermanProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, products] = await Promise.all([getPublicProduct(slug), getPublicProducts()]);
  if (!p) notFound();

  const numericPrice = Number(p.price.replace(/[^0-9.]/g, ""));
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    url: `${SITE_URL}/de/products/${p.slug}`,
    brand: { "@type": "Brand", name: "Mulang Apparel" },
    sku: p.sku,
    image: p.img ? [new URL(p.img, SITE_URL).toString()] : undefined,
    description: buildProductSpecLine(p) || p.name,
    ...(Number.isFinite(numericPrice) && numericPrice > 0
      ? {
          offers: {
            "@type": "Offer",
            price: numericPrice.toFixed(2),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            description:
              "FOB-Guangzhou-Stückpreis für Serienbestellungen. Fracht, Zölle und Einfuhrsteuern werden je Zielland separat angeboten.",
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "USD" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: SHIP_TO },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: { "@type": "QuantitativeValue", ...BULK_HANDLING },
                transitTime: { "@type": "QuantitativeValue", ...BULK_TRANSIT },
              },
            },
            hasMerchantReturnPolicy: {
              "@type": "MerchantReturnPolicy",
              applicableCountry: SHIP_TO,
              returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
              description:
                "Individuelle Serienaufträge werden nach dem freigegebenen Muster gefertigt und sind vom Umtausch ausgeschlossen. Fehlerhafte oder falsch gelieferte Ware wird ersetzt oder erstattet.",
            },
          },
        }
      : {}),
  };

  const relatedProducts = products
    .filter((product) => product.cat === p.cat && product.slug !== p.slug)
    .slice(0, 4);
  const capCopy = capCopyFor(slug);

  const structuredData: Record<string, unknown>[] = [productJsonLd];
  if (capCopy) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE_URL}/de` },
        { "@type": "ListItem", position: 2, name: "Produkte", item: `${SITE_URL}/de/products` },
        { "@type": "ListItem", position: 3, name: p.name, item: `${SITE_URL}/de/products/${p.slug}` },
      ],
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetailClient product={p} relatedProducts={relatedProducts} locale="de" />
      {capCopy && <CapEditorial copy={capCopy} />}
    </>
  );
}
