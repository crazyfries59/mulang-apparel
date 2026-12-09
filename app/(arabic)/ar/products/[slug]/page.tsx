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
 * Arabic product detail page.
 *
 * Same record and layout as the English page; the body copy comes from
 * lib/seo/narrative/ar.ts and the labels from the Arabic dictionary. The style
 * name stays in English because that is the string a Gulf buyer searches when
 * matching a piece they already stock.
 */
const SHIP_TO = ["AE", "SA", "KW", "QA", "BH", "OM", "EG", "JO", "US", "GB"];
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

  const title = `${p.name} – تصنيع من ${p.moq} | Mulang Apparel`;
  const description = `${p.name}. ${buildProductSpecLine(p) || ""} الحد الأدنى ${p.moq}، ومدة الإنتاج ${p.lead}. العيّنة وعرض السعر عند الطلب.`.replace(/\s+/g, " ").trim();

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/ar/products/${p.slug}`,
      languages: alternatesFor(`/products/${p.slug}`, ["ar", "de"]),
    },
    openGraph: {
      title,
      description,
      locale: "ar_AE",
      images: p.img ? [{ url: p.img }] : undefined,
    },
  };
}

export default async function ArabicProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, products] = await Promise.all([getPublicProduct(slug), getPublicProducts()]);
  if (!p) notFound();

  const numericPrice = Number(p.price.replace(/[^0-9.]/g, ""));
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    url: `${SITE_URL}/ar/products/${p.slug}`,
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
              "سعر القطعة FOB قوانغتشو لطلبات الجملة. الشحن والرسوم وضرائب الاستيراد تُسعّر منفصلة حسب بلد الوصول.",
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
                "تُصنّع طلبات الجملة حسب الطلب بعد اعتماد العيّنة ولا تُرد. والقطع المعيبة أو المرسلة خطأً تُستبدل أو يُعاد ثمنها.",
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
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/ar` },
        { "@type": "ListItem", position: 2, name: "المنتجات", item: `${SITE_URL}/ar/products` },
        { "@type": "ListItem", position: 3, name: p.name, item: `${SITE_URL}/ar/products/${p.slug}` },
      ],
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetailClient product={p} relatedProducts={relatedProducts} locale="ar" />
      {capCopy && <CapEditorial copy={capCopy} />}
    </>
  );
}
