import type { Metadata } from "next";
import CategoryShelf from "@/components/CategoryShelf";
import { alternatesFor } from "@/lib/i18n/locales";
import { shelfText } from "@/lib/i18n/shelf-copy";

export const revalidate = 600;

const SLUG = "t-shirts" as const;
const PATH = `/products/${SLUG}`;
const text = shelfText("de", SLUG);

export const metadata: Metadata = {
  title: { absolute: text.title },
  description: text.description,
  alternates: { canonical: `/de${PATH}`, languages: alternatesFor(PATH) },
  openGraph: { title: text.title, description: text.description, locale: "de_DE" },
};

export default function GermanTShirtsPage() {
  return <CategoryShelf locale="de" slug={SLUG} />;
}
