import type { Metadata } from "next";
import Link from "next/link";
import { getPublicProducts } from "@/lib/content/products";
import { toBrowseProduct, oversizedFirst } from "@/lib/products/specs";
import ProductCard from "@/components/ProductCard";
import { alternatesFor } from "@/lib/i18n/locales";
import { SHELF_SLUGS, shelfCopy, shelfPath } from "@/lib/i18n/shelf-copy";

/**
 * The Arabic catalogue index.
 *
 * Server-rendered wall of style links with Arabic copy above it, for the same
 * reason as the German one: a product page nothing links to stays
 * "Discovered — currently not indexed", and the pilot's seven pages had no route
 * into the 331 styles at all.
 */
export const revalidate = 600;

const TITLE = "المنتجات – 331 موديلًا للتصنيع حسب الطلب | Mulang Apparel";
const DESCRIPTION =
  "331 موديلًا من إنتاجنا في قوانغتشو: تي شيرتات وهوديز وبناطيل وشورتات من 145 إلى 500 gsm. الحد الأدنى من 50 قطعة، والعيّنة وعرض السعر عند الطلب.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/products",
    languages: alternatesFor("/products", ["ar", "de"]),
  },
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "ar_AE" },
};

const INTRO = [
  "331 موديلًا، جميعها من خط إنتاجنا في قوانغتشو — لا كتالوج وسيط. تي شيرتات وهوديز وبناطيل رياضية وشورتات وأغطية رأس، من قطن 145 gsm حتى فليس 500 gsm.",
  "كل موديل قابل للتعديل: عرض الجسم، والكتف المنسدل، وياقة الرقبة، وطول الكم، وكثافة الغرزة عند الحاشية. وزن القماش هو أول ما يُحسم، لأنه يحدّد كيف تسقط القطعة قبل أن تُطبع عليها أي طباعة.",
  "كل موديل يؤدي إلى صفحة خاصة بمواصفاته المقيسة ونطاق مقاساته والحد الأدنى ومدة الإنتاج. الأسعار المعروضة للقطعة الواحدة في شريحة 50 قطعة.",
];

export default async function ArabicProductsPage() {
  const products = await getPublicProducts();
  const list = oversizedFirst(products.map(toBrowseProduct));

  return (
    <section className="py-16 px-6">
      <div className="container">
        <p className="text-[0.62rem] font-semibold uppercase tracking-normal text-violet-400/80 mb-3">
          التشكيلة
        </p>
        <h1 className="font-display-serif text-white text-[clamp(1.9rem,3.4vw,3rem)] leading-tight mb-6">
          المنتجات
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
            <span className="text-white font-semibold">{list.length}</span> موديلًا
          </span>
          <span className="text-white/45">
            الحد الأدنى <span className="text-white/70">من 50 قطعة</span>
          </span>
          <span className="text-white/45">
            مدة الإنتاج <span className="text-white/70">21–30 يومًا</span>
          </span>
          <Link href="/ar/contact" className="ms-auto text-violet-400 hover:text-violet-300 font-medium">
            اطلب عرض سعر
          </Link>
        </div>

        {/* The three shelves with a page of their own; see the German index. */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {SHELF_SLUGS.map((shelf) => (
            <Link
              key={shelf}
              href={shelfPath("ar", shelf)}
              className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-[0.78rem] text-white/65 transition-colors hover:border-white/30 hover:text-white"
            >
              {shelfCopy("ar").shelves[shelf].label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} hrefBase="/ar/products" />
          ))}
        </div>
      </div>
    </section>
  );
}
