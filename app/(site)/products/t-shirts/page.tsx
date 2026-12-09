import type { Metadata } from "next";
import ProductArchive, { buildArchiveMetadata } from "@/components/ProductArchive";
import { getPublicProducts } from "@/lib/content/products";
import { TSHIRTS_ARCHIVE as archive } from "@/lib/seo/category-archives";

export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  return buildArchiveMetadata(archive, 1);
}

export default async function TShirtsArchivePage() {
  /* The archive needs the whole catalogue, not just this shelf: its category
     rail shows a count for every shelf. */
  const products = await getPublicProducts();
  return <ProductArchive archive={archive} products={products} page={1} />;
}
