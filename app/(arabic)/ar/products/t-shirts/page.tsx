import type { Metadata } from "next";
import CategoryShelf from "@/components/CategoryShelf";
import { alternatesFor } from "@/lib/i18n/locales";
import { shelfText } from "@/lib/i18n/shelf-copy";

export const revalidate = 600;

const SLUG = "t-shirts" as const;
const PATH = `/products/${SLUG}`;
const text = shelfText("ar", SLUG);

export const metadata: Metadata = {
  title: { absolute: text.title },
  description: text.description,
  alternates: { canonical: `/ar${PATH}`, languages: alternatesFor(PATH) },
  openGraph: { title: text.title, description: text.description, locale: "ar_AE" },
};

export default function ArabicTShirtsPage() {
  return <CategoryShelf locale="ar" slug={SLUG} />;
}
