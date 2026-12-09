/**
 * Categories that own an indexable archive page.
 *
 * A category belongs here only when it holds enough styles to fill a page on
 * its own. From the 331-style catalogue: t-shirts 145, hoodies 73, pants 67 —
 * together 86% of the line. The eleven remaining shelves hold 2–9 styles each,
 * where a dedicated page would be thin content and dilute the site, so they
 * stay as ?cat= filters on /products.
 *
 * The paths are static segments under /products, which take precedence over
 * /products/[slug]. No product may ever be given a slug equal to one of these
 * keys, or its detail page would be shadowed.
 */
import { CATEGORY_ARCHIVE_PATHS } from "./category-href";

export type ArchiveConfig = {
  slug: string;
  /** Shelf label, matches the category label used in the sidebar. */
  label: string;
  path: string;
  h1: string;
  title: string;
  description: string;
  /** Opening copy, 2–3 short paragraphs. */
  intro: string[];
  /** Sub-categories shown as filter links above the grid. */
  subs: { label: string; slug: string }[];
  /** The manufacturing landing page this archive feeds. */
  landing?: { href: string; label: string };
};

export const TSHIRTS_ARCHIVE: ArchiveConfig = {
  slug: "t-shirts",
  label: "T-Shirts",
  path: CATEGORY_ARCHIVE_PATHS["t-shirts"],
  h1: "Custom T-Shirts",
  title: "Custom T-Shirts — 145 Blank & Printed Styles | Mulang Apparel",
  description:
    "145 t-shirt styles from 50 pcs: 160–300 gsm cotton, oversized and boxy fits, polo, long sleeve and tank tops. Screen print, embroidery and garment dye in-house.",
  intro: [
    "145 t-shirt styles, from a 160 gsm summer tee up to a 300 gsm boxy heavyweight. Short sleeve, polo, long sleeve and tank tops, in cotton, cotton–poly and Sorona blends.",
    "Everything here can change: the body width, the drop shoulder, the neck rib, the sleeve length, the stitch density on the hem. The fabric weight is the number to settle first, because it decides how the tee falls before any print goes on it.",
    "Each style links to its own page with the measured spec, size range, MOQ and lead time. Prices shown are per piece at the 50–99 band.",
  ],
  subs: [
    { label: "Short Sleeve", slug: "short-sleeve" },
    { label: "Polo", slug: "polo" },
    { label: "Long Sleeve", slug: "long-sleeve" },
    { label: "Tank Top", slug: "tank-top" },
  ],
  landing: { href: "/t-shirt-manufacturer", label: "T-shirt manufacturing: weights, fits and MOQ" },
};

export const HOODIES_ARCHIVE: ArchiveConfig = {
  slug: "hoodies",
  label: "Hoodies",
  path: CATEGORY_ARCHIVE_PATHS.hoodies,
  h1: "Custom Hoodies & Sweatshirts",
  title: "Custom Hoodies — 73 Fleece & Terry Styles | Mulang Apparel",
  description:
    "73 hoodie styles from 50 pcs: 300–500 gsm fleece and French terry, pullover, zip-up and crewneck. Acid wash, spray dye, puff print and embroidery in-house.",
  intro: [
    "73 hoodie styles, 300 gsm lightweight terry through 500 gsm polar fleece. Pullover, zip-up and crewneck, brushed fleece and loop-back terry side by side.",
    "The middle band around 350–400 gsm is what most private label programmes order: heavy enough to hold a boxy shape, light enough to wear in autumn. Above 450 gsm the garment stands away from the body and reads as a statement piece.",
    "Every style can change fabric, weight, hood depth, pocket, drawcord and decoration. Wash and dye are applied after sewing, which is why the seams take colour unevenly.",
  ],
  subs: [
    { label: "Pullover Hoodie", slug: "pullover-hoodie" },
    { label: "Zip Up Hoodie", slug: "zip-up-hoodie" },
    { label: "Crewneck Sweatshirt", slug: "crewneck-sweatshirt" },
  ],
  landing: { href: "/custom-hoodie-manufacturer", label: "Hoodie manufacturing: fleece weights and finishing" },
};

export const PANTS_ARCHIVE: ArchiveConfig = {
  slug: "pants",
  label: "Sweatpants & Shorts",
  path: CATEGORY_ARCHIVE_PATHS.pants,
  h1: "Custom Sweatpants, Joggers & Shorts",
  title: "Custom Sweatpants & Shorts — 67 Styles, 240–450 GSM | Mulang Apparel",
  description:
    "67 trouser styles from 50 pcs: 350, 400, 420 and 450 gsm fleece and French terry sweatpants, joggers, wide-leg pants and shorts. Acid wash and snow wash in-house.",
  intro: [
    "67 trouser styles: 31 sweatpants and joggers, 30 shorts, plus six unlabelled cuts. Fleece and French terry from 240 gsm up to 450 gsm.",
    "350–380 gsm is the band that holds a clean straight leg without collapsing; 420 gsm and above is what the wide-leg and boxy silhouettes are built on. The waistband is where cheap sweatpants fail, so every style here uses a ribbed band with a real elastic core and a cotton drawcord.",
    "Rise, inseam and leg opening are graded separately, so a wide leg does not simply mean a larger waist.",
  ],
  subs: [
    { label: "Sweatpants", slug: "sweatpants" },
    { label: "Shorts", slug: "shorts" },
  ],
  landing: { href: "/custom-pants-manufacturer", label: "Sweatpants manufacturing: weights, wash and MOQ" },
};

export const CATEGORY_ARCHIVES: ArchiveConfig[] = [TSHIRTS_ARCHIVE, HOODIES_ARCHIVE, PANTS_ARCHIVE];

export const ARCHIVE_PAGE_SIZE = 36;

export const archiveFor = (slug: string) => CATEGORY_ARCHIVES.find((archive) => archive.slug === slug);

export const archiveByPath = (path: string) => CATEGORY_ARCHIVES.find((archive) => archive.path === path);

/** Page 1 lives at the archive path; later pages at /page/N. */
export const archivePageHref = (archive: ArchiveConfig, page: number) =>
  page <= 1 ? archive.path : `${archive.path}/page/${page}`;

export const archivePageCount = (total: number) =>
  Math.max(1, Math.ceil(total / ARCHIVE_PAGE_SIZE));
