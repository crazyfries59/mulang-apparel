import { notFound } from "next/navigation";
import ProductArchive, { buildArchiveMetadata } from "@/components/ProductArchive";
import { getPublicProducts } from "@/lib/content/products";
import { TSHIRTS_ARCHIVE as archive, archivePageCount } from "@/lib/seo/category-archives";

export const revalidate = 600;

const shelf = async () => (await getPublicProducts()).filter((product) => product.cat === archive.slug);

export async function generateStaticParams() {
  const total = archivePageCount((await shelf()).length);
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  return buildArchiveMetadata(archive, Number(page));
}

export default async function TShirtsArchivePaginatedPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const number = Number(page);
  const products = await shelf();
  if (!Number.isInteger(number) || number < 2 || number > archivePageCount(products.length)) notFound();
  return <ProductArchive archive={archive} products={products} page={number} />;
}
