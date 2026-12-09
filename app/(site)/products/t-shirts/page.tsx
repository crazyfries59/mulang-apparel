import type { Metadata } from "next";
import ProductArchive, { buildArchiveMetadata } from "@/components/ProductArchive";
import { getPublicProducts } from "@/lib/content/products";
import { TSHIRTS_ARCHIVE as archive } from "@/lib/seo/category-archives";

export const revalidate = 600;

const shelf = async () => (await getPublicProducts()).filter((product) => product.cat === archive.slug);

export async function generateMetadata(): Promise<Metadata> {
  return buildArchiveMetadata(archive, 1);
}

export default async function TShirtsArchivePage() {
  const products = await shelf();
  return <ProductArchive archive={archive} products={products} page={1} />;
}
