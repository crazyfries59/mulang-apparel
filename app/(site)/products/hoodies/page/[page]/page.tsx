import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductArchive, { buildArchiveMetadata } from "@/components/ProductArchive";
import { getPublicProducts } from "@/lib/content/products";
import { HOODIES_ARCHIVE as archive, archivePageCount } from "@/lib/seo/category-archives";
import type { Product } from "@/app/(site)/products/data";

export const revalidate = 600;

const shelfSize = (products: Product[]) => products.filter((product) => product.cat === archive.slug).length;

export async function generateStaticParams() {
  const total = archivePageCount(shelfSize(await getPublicProducts()));
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  return buildArchiveMetadata(archive, Number(page));
}

export default async function HoodiesArchivePaginatedPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const number = Number(page);
  const products = await getPublicProducts();
  if (!Number.isInteger(number) || number < 2 || number > archivePageCount(shelfSize(products))) notFound();
  return <ProductArchive archive={archive} products={products} page={number} />;
}
