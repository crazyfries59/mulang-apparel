import { FILTER_FIELDS, type FilterKey, type Product } from "@/app/(site)/products/data";

/** Fields a grid card and the spec filters actually read. */
export type BrowseProduct = Pick<
  Product,
  "id" | "name" | "slug" | "price" | "img" | "gsm" | "badge" | "sku" | "cat" | "sub" | "attrs" | "fabric"
>;

/** Strip the record down to what a grid needs, for lists handed to client components. */
export const toBrowseProduct = (product: Product): BrowseProduct => ({
  id: product.id,
  name: product.name,
  slug: product.slug,
  price: product.price,
  img: product.img,
  gsm: product.gsm,
  badge: product.badge,
  sku: product.sku,
  cat: product.cat,
  sub: product.sub,
  attrs: product.attrs,
  fabric: product.fabric,
});

export const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/* A shelf opens on the oversized silhouettes. They are the widest, most
   photogenic shape in the range, so a wall of 300 cards leads with the styles
   that show what the factory can make. Everything else keeps the order it
   arrived in — this is a partition, not a re-sort, so nothing else moves. */
export function oversizedFirst<T extends { attrs?: Record<string, string[]> }>(list: T[]): T[] {
  const isOversized = (p: T) =>
    (p.attrs?.fit ?? []).some((value) => value.toLowerCase().replace(/[^a-z]/g, "") === "oversized");
  const leading: T[] = [];
  const rest: T[] = [];
  for (const item of list) (isOversized(item) ? leading : rest).push(item);
  return [...leading, ...rest];
}

/* Style numbers are displayed as "#K1160" but buyers type "k1160", "1160" or "K-1160",
   so the query is also compared with every separator removed. */
export const matchesQuery = (product: BrowseProduct, q: string, nq: string) => {
  const fields = [
    product.id,
    product.sku ?? "",
    product.name,
    product.cat,
    product.sub,
    product.fabric,
    product.slug,
    ...Object.values(product.attrs ?? {}).flat(),
  ];
  if (fields.some((f) => f.toLowerCase().includes(q))) return true;
  return nq !== "" && fields.some((f) => normalize(f).includes(nq));
};

/* Weight has ~50 distinct GSM values from Hongyu; group them into the same
   four bands the reference site uses so the filter stays readable. */
const weightBand = (gsm: string): string | null => {
  const n = parseInt(gsm, 10);
  if (!Number.isFinite(n)) return null;
  if (n <= 180) return "Up to 180 GSM";
  if (n <= 250) return "180-250 GSM";
  if (n <= 350) return "250-350 GSM";
  return "350+ GSM";
};
const WEIGHT_BANDS = ["Up to 180 GSM", "180-250 GSM", "250-350 GSM", "350+ GSM"];

export const valueOf = (p: BrowseProduct, key: FilterKey): string[] =>
  key === "weight"
    ? (p.attrs?.weight ?? []).map(weightBand).filter((v): v is string => Boolean(v))
    : (p.attrs?.[key] ?? []);

/* Mirror Hongyu's priority order for the most common options; everything
   else follows alphabetically so the list is stable across syncs. */
const PRIORITY: Record<FilterKey, string[]> = {
  fit: ["Oversized", "Regular", "Boxy", "Slim", "Crop", "Raglan"],
  composition: [
    "100% Cotton",
    "Cotton & Polyester",
    "Cotton & Spandex",
    "Polyester",
    "Nylon",
    "Cotton & Sorona",
    "Modal",
    "Terry",
    "Spandex",
    "Bamboo",
    "Lyocell",
  ],
  fabric: ["French Terry", "Fleece", "Jersey", "Pique", "Denim", "Waffle", "Mesh", "Canvas"],
  weight: WEIGHT_BANDS,
  look: ["Solid", "Washed", "Color Block", "Print"],
  for: ["Unisex", "Men", "Women", "Kids", "Baby"],
  occasion: ["Streetwear", "Sports & Gym", "Casual", "Outdoor", "Y2K", "Beach & Swim", "Loungewear", "Workwear"],
};

/** Options are scoped to the products on screen: no spec is offered that would empty the grid. */
export function buildAttrOptions(products: BrowseProduct[]): Record<FilterKey, string[]> {
  const out: Record<FilterKey, string[]> = {
    fit: [],
    composition: [],
    fabric: [],
    weight: [],
    look: [],
    for: [],
    occasion: [],
  };
  for (const field of FILTER_FIELDS) {
    const seen = new Set<string>();
    for (const p of products) for (const v of valueOf(p, field.key)) seen.add(v);
    const priority = PRIORITY[field.key].filter((v) => seen.has(v));
    out[field.key] = [...priority, ...[...seen].filter((v) => !priority.includes(v)).sort()];
  }
  return out;
}

/** Only count choices the products on screen actually offer. */
export function countActiveSpecs(
  selected: Partial<Record<FilterKey, string>>,
  options: Record<FilterKey, string[]>,
): number {
  return FILTER_FIELDS.filter((field) => {
    const chosen = selected[field.key];
    return Boolean(chosen && options[field.key].includes(chosen));
  }).length;
}

export function applySpecs(
  products: BrowseProduct[],
  selected: Partial<Record<FilterKey, string>>,
  options: Record<FilterKey, string[]>,
): BrowseProduct[] {
  let list = products;
  for (const field of FILTER_FIELDS) {
    const chosen = selected[field.key];
    /* A choice the shelf no longer offers is ignored rather than emptying the grid. */
    if (chosen && options[field.key].includes(chosen)) {
      list = list.filter((p) => valueOf(p, field.key).includes(chosen));
    }
  }
  return list;
}
