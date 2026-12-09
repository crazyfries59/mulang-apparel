/* ─────────────────────────────────────────────────────────────────
   Mulang Apparel — catalog cloned 1:1 from Hongyu Apparel.
   Categories + products mirror hongyuapparel.com exactly.
   Product data lives in ./hongyu-products.json (331 products, synced 2026-11-27).
   Images: mirrored into public/products/<category>/<slug>/ by
   scripts/migrate-product-images.mjs so the site no longer depends on a
   third-party server for its own product photos.
   ───────────────────────────────────────────────────────────────── */

import raw from "./hongyu-products.json" with { type: "json" };
import { applyGalleryOverrides, COVER_OVERRIDES } from "./cover-overrides";

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Matches the naming scheme scripts/migrate-product-images.mjs downloads into.
const localImg = (top: string, slug: string, kind: "img" | "detail", i: number) =>
  `/products/${top}/${slug}/${kind}-${i + 1}.jpg`;

/* ── Category taxonomy (identical to Hongyu) ────────────────────── */
export type Category = {
  slug: string;
  label: string;
  img: string;
  subs?: { label: string; slug: string }[];
};

const TREE: { slug: string; label: string; subs?: { label: string; slug: string }[] }[] = [
  {
    slug: "t-shirts", label: "T-Shirts",
    subs: [
      { label: "Short Sleeve",  slug: "short-sleeve" },
      { label: "Polo",          slug: "polo" },
      { label: "Long Sleeve",   slug: "long-sleeve" },
      { label: "Tank Top",      slug: "tank-top" },
    ],
  },
  {
    slug: "pants", label: "Pants",
    subs: [
      { label: "Shorts",     slug: "shorts" },
      { label: "Sweatpants", slug: "sweatpants" },
    ],
  },
  {
    slug: "hoodies", label: "Hoodies",
    subs: [
      { label: "Pullover Hoodie",      slug: "pullover-hoodie" },
      { label: "Zip Up Hoodie",        slug: "zip-up-hoodie" },
      { label: "Crewneck Sweatshirt",  slug: "crewneck-sweatshirt" },
    ],
  },
  { slug: "baby",           label: "Baby" },
  { slug: "kids-wear",      label: "Kids Wear" },
  { slug: "fishing-shirt",  label: "Fishing Shirt" },
  { slug: "denim",          label: "Denim" },
  { slug: "accessories",    label: "Accessories" },
  { slug: "sleepwear",      label: "Sleepwear" },
  { slug: "shirt",          label: "Shirt" },
  { slug: "swimwear",       label: "Swimwear" },
  { slug: "dresses",        label: "Dresses" },
  { slug: "jersey",         label: "Jersey" },
  { slug: "sweater",        label: "Sweater" },
];

/* ── Multi-dimensional attributes (mirrors Hongyu's product filters) ─
   Each value array is usually length 0 or 1; some products legitimately
   carry several Fit / For / Look labels, so keep them as arrays. */
export type Attributes = {
  fit: string[];
  composition: string[];
  fabric: string[];
  weight: string[];
  look: string[];
  for: string[];
  occasion: string[];
};

export const FILTER_FIELDS = [
  { key: "fit", label: "Fit" },
  { key: "composition", label: "Composition" },
  { key: "fabric", label: "Fabric" },
  { key: "weight", label: "Weight" },
  { key: "look", label: "Look" },
  { key: "for", label: "For" },
  { key: "occasion", label: "Occasion" },
] as const;

export type FilterKey = typeof FILTER_FIELDS[number]["key"];

/* ── Product shape used across the UI ───────────────────────────── */
export type Intro = {
  Feature?: string; Size?: string; Material?: string; Weight?: string;
  Blank?: string; "Logo customization"?: string; "Clothing Customize"?: string;
};

export type Product = {
  id: string; name: string; cat: string; sub: string;
  gsm: string; price: string; moq: string; lead: string;
  fabric: string; badge: string; img: string; desc: string;
  sizes?: string; gallery: string[]; slug: string; intro: Intro;
  details: string[];
  attrs: Attributes;
  sku?: string;
  seoTitle?: string;
  seoDescription?: string;
};

type RawProduct = {
  id: number; name: string; slug: string; price: string;
  top: string; sub: string; imgs: string[]; intro?: Intro; details?: string[];
  attrs?: Partial<Attributes>;
};

const catalogBySlug = new Map(raw.products.map((product) => [product.slug, product]));

const normalizeSku = (value?: string | null) => {
  const sku = value?.trim().replace(/^#\s*/, "");
  return sku && /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/i.test(sku) && /\d/.test(sku) ? sku : undefined;
};

export function getProductSku(slug: string, productCode?: string | null): string | undefined {
  const catalogProduct = catalogBySlug.get(slug);
  const sku = normalizeSku(productCode);
  // Imported catalog IDs can still be used by old invoices. Publish the source style instead.
  if (sku && (!catalogProduct || sku !== String(catalogProduct.id))) return sku;
  return normalizeSku(catalogProduct?.name.match(/^#?\s*(\S+)\s/)?.[1]);
}

export function nameWithoutSku(product: Pick<Product, "name" | "sku">): string {
  const prefix = product.name.match(/^#?\s*(\S+)\s+/);
  return prefix && prefix[1].toLowerCase() === product.sku?.toLowerCase()
    ? product.name.slice(prefix[0].length)
    : product.name;
}

const EMPTY_ATTRS: Attributes = {
  fit: [], composition: [], fabric: [], weight: [], look: [], for: [], occasion: [],
};
const readAttrs = (raw?: Partial<Attributes>): Attributes =>
  raw ? { ...EMPTY_ATTRS, ...Object.fromEntries(
    Object.entries(EMPTY_ATTRS).map(([k]) => [k, Array.isArray(raw[k as keyof Attributes]) ? raw[k as keyof Attributes]! : []]),
  ) } as Attributes : { ...EMPTY_ATTRS };

/* derive display fields from the product name */
const extractId = (name: string) => {
  const m = name.match(/^#?\s*([A-Za-z0-9.\-]+)/);
  return m ? "#" + m[1].replace(/^#/, "") : "#—";
};
const extractGsm = (name: string) => {
  const m = name.match(/(\d{2,3})\s?gsm/i) || name.match(/(\d{2,3})\s?g\b/i);
  return m ? `${m[1]}GSM` : "—";
};
const FABRICS = ["Cotton", "Denim", "Fleece", "Terry", "Linen", "Polyester", "Knit", "Wool", "Sorona", "Hemp", "Nylon", "Pima", "Acrylic"];
const extractFabric = (name: string) => {
  const found = FABRICS.filter(f => new RegExp(f, "i").test(name));
  return found.length ? found.slice(0, 2).join(" / ") : "Custom Fabric";
};
const cleanName = (name: string) =>
  name.replace(/^#?\s*[A-Za-z0-9.\-]+\s*/, "").trim() || name;

/* The Hongyu export stores apostrophes as entities ("Kids&#8217;"); left alone they
   would print as literal text on the cards and in page titles. */
const decodeEntities = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/* Replace any Hongyu brand references in display text with Mulang (URLs are never passed here). */
const debrand = (s?: string) =>
  decodeEntities(s ?? "")
    .replace(/HONGYU/g, "MULANG")
    .replace(/Hongyu/g, "Mulang")
    .replace(/hongyu(?!apparel)/gi, "Mulang");

/* Trim marketing tail that bled into a parsed intro field (e.g. "100% Cotton MOQ: ... Don't like ..."). */
const trimField = (s?: string) =>
  debrand((s ?? "").split(/\s+(?:MOQ\s*:|Don['’]t\s+like|Don['’]t\s+Like|This\s+product\s+has)/i)[0].trim());

const cleanIntro = (intro: Intro): Intro => {
  const out: Intro = {};
  (Object.keys(intro) as (keyof Intro)[]).forEach(k => {
    const v = intro[k];
    if (v) out[k] = trimField(v);
  });
  return out;
};

const moqFor = (top: string) => (top === "accessories" ? "100 pcs" : "50 pcs");
/* Bulk production runs 21-30 days after sample approval for every category.
   The previous 14/21-day split contradicted the home page FAQ (which already
   said 21-30) and every category landing page, so buyers were reading two
   different schedules on the same site. */
const leadFor = (_top: string) => "21-30 days";

export const PRODUCTS: Product[] = (raw.products as RawProduct[]).map(p => {
  const imgs = applyGalleryOverrides(
    p.slug,
    (p.imgs.length ? p.imgs : []).map((_, i) => localImg(p.top, p.slug, "img", i)),
  );
  const name = debrand(p.name.replace(/^#?\s*/, "").trim());
  const intro = cleanIntro((p.intro ?? {}) as Intro);
  // prefer the real Material / Weight from the scraped intro when present
  const fabric = intro.Material?.trim() || extractFabric(p.name);
  // GSM: product name is the most reliable (e.g. "275G"); intro Weight is a fallback
  let gsm = extractGsm(p.name);
  if (gsm === "—") {
    const m = intro.Weight?.match(/(\d{2,3})\s?gsm/i) || intro.Weight?.match(/(\d{2,3})\s?g\b/i);
    if (m) gsm = `${m[1]}GSM`;
  }
  const cover = COVER_OVERRIDES[p.slug];
  return {
    id: extractId(p.name),
    sku: getProductSku(p.slug),
    name: debrand(cleanName(p.name)),
    cat: p.top,
    sub: p.sub || "",
    gsm,
    price: "$" + p.price,
    moq: moqFor(p.top),
    lead: leadFor(p.top),
    fabric,
    badge: "",
    img: COVER_OVERRIDES[p.slug] ?? (imgs[0] || ""),
    desc: intro.Feature?.trim() || name,
    sizes: intro.Size?.trim(),
    gallery: cover ? [cover, ...imgs.filter((src) => src !== cover)] : imgs.length ? imgs : [imgs[0] || ""],
    slug: p.slug,
    intro,
    details: (p.details ?? []).map((_, i) => localImg(p.top, p.slug, "detail", i)),
    attrs: readAttrs(p.attrs),
  };
});

/* Build CATEGORIES with a representative image taken from the first product in each */
const firstImg = (slug: string) =>
  PRODUCTS.find(p => p.cat === slug || p.sub === slug)?.img || "";

export const CATEGORIES: Category[] = TREE.map(c => ({
  slug: c.slug,
  label: c.label,
  img: firstImg(c.slug),
  subs: c.subs,
}));

/* count helper for sidebar — matches top-level cat OR sub */
export const countFor = (slug: string) =>
  PRODUCTS.filter(p => p.cat === slug || p.sub === slug).length;

export const findProduct = (slug: string) => PRODUCTS.find(p => p.slug === slug);

const SUB_LABELS: Record<string, string> = {};
for (const c of TREE) for (const s of c.subs ?? []) SUB_LABELS[s.slug] = s.label;
export const catLabel = (slug: string) =>
  CATEGORIES.find(c => c.slug === slug)?.label ?? SUB_LABELS[slug] ?? slug;
