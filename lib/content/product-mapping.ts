import { getProductSku, type Attributes, type Intro, type Product } from "@/app/(site)/products/data";
import { applyGalleryOverrides, COVER_OVERRIDES } from "@/app/(site)/products/cover-overrides";

const ATTR_KEYS: (keyof Attributes)[] = ["fit", "composition", "fabric", "weight", "look", "for", "occasion"];

/* Bulk production runs 21-30 days after sample approval for the whole
   catalogue. The 241 imported records still carry the old 14-day value, and a
   product page promising 14 days while the home page FAQ promises 21-30 is the
   kind of contradiction a buyer plans a launch around.

   Only the stale values are rewritten rather than the whole field being
   overridden: a lead time entered against a single style later still has to
   render, otherwise editing the CMS would silently do nothing. */
const BULK_LEAD_TIME = "21-30 days";
const STALE_LEAD_TIMES = new Set(["14 days", "21 days", "14-21 days", "14–21 days", "7-14 days", "7–14 days"]);

const leadTimeFor = (value?: string | null) => {
  const trimmed = value?.trim();
  if (!trimmed || STALE_LEAD_TIMES.has(trimmed)) return BULK_LEAD_TIME;
  return trimmed;
};

export type CmsProductDocument = {
  productCode?: string | null;
  name: string;
  slug: string;
  category?: string | null;
  subcategory?: string | null;
  gsm?: string | null;
  price?: string | null;
  moq?: string | null;
  leadTime?: string | null;
  fabric?: string | null;
  badge?: string | null;
  coverImage?: string | null;
  description?: string | null;
  sizes?: string | null;
  gallery?: { image?: string | null }[] | null;
  details?: { image?: string | null }[] | null;
  intro?: {
    feature?: string | null;
    sizeInfo?: string | null;
    material?: string | null;
    weight?: string | null;
    blank?: string | null;
    logoCustomization?: string | null;
    clothingCustomization?: string | null;
  } | null;
  seo?: { title?: string | null; description?: string | null } | null;
  attributes?: Record<string, unknown> | null;
};

const mapAttributes = (value: Record<string, unknown> | null | undefined): Attributes => {
  const out: Attributes = { fit: [], composition: [], fabric: [], weight: [], look: [], for: [], occasion: [] };
  for (const key of ATTR_KEYS) {
    const raw = value?.[key];
    out[key] = Array.isArray(raw) ? raw.filter((v): v is string => typeof v === "string") : [];
  }
  return out;
};

export function mapCmsProduct(document: CmsProductDocument): Product {
  const intro: Intro = {};
  if (document.intro?.feature) intro.Feature = document.intro.feature;
  if (document.intro?.sizeInfo) intro.Size = document.intro.sizeInfo;
  if (document.intro?.material) intro.Material = document.intro.material;
  if (document.intro?.weight) intro.Weight = document.intro.weight;
  if (document.intro?.blank) intro.Blank = document.intro.blank;
  if (document.intro?.logoCustomization) intro["Logo customization"] = document.intro.logoCustomization;
  if (document.intro?.clothingCustomization) intro["Clothing Customize"] = document.intro.clothingCustomization;

  const gallery = (document.gallery ?? [])
    .map((item) => item.image?.trim() ?? "")
    .filter(Boolean);
  const catalogueCover = document.coverImage?.trim() || gallery[0] || "";
  /* A few blocks carry a marketplace photo as their catalogue cover. Swap in the
     factory shot (and put it first in the gallery) so the card, the detail page
     and the landing page show the same product. */
  const override = COVER_OVERRIDES[document.slug];
  const coverImage = override || catalogueCover;
  if (override) {
    const rest = gallery.filter((src) => src !== override);
    gallery.splice(0, gallery.length, override, ...rest);
  } else if (coverImage && !gallery.includes(coverImage)) {
    gallery.unshift(coverImage);
  }

  /* Two headwear shelves still carry a marketplace shot mid-gallery. The swap
     list replaces those in place, so the shot count is unchanged. */
  const finalGallery = applyGalleryOverrides(document.slug, gallery);

  return {
    id: document.productCode?.trim() || "—",
    sku: getProductSku(document.slug, document.productCode),
    name: document.name,
    cat: document.category || "t-shirts",
    sub: document.subcategory || "",
    gsm: document.gsm?.trim() || "—",
    price: document.price?.trim() || "—",
    moq: document.moq?.trim() || "—",
    lead: leadTimeFor(document.leadTime),
    fabric: document.fabric?.trim() || "—",
    badge: document.badge?.trim() || "",
    img: coverImage,
    desc: document.description?.trim() || "",
    sizes: document.sizes?.trim() || undefined,
    gallery: finalGallery.length ? finalGallery : coverImage ? [coverImage] : [],
    slug: document.slug,
    intro,
    details: (document.details ?? [])
      .map((item) => item.image?.trim() ?? "")
      .filter(Boolean),
    attrs: mapAttributes(document.attributes),
    seoTitle: document.seo?.title?.trim() || undefined,
    seoDescription: document.seo?.description?.trim() || undefined,
  };
}
