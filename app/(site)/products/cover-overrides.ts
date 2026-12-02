/**
 * Cover overrides for products whose catalogue photo came from a supplier
 * listing. Keyed by slug so the CMS record stays untouched — editing the record
 * in Payload still renders whatever the editor chose, unless the slug is listed
 * here.
 *
 * Headwear: the accessories shelf only holds five SKUs and its original covers
 * were marketplace shots of other people's caps. These are the same factory
 * photos used on the cap landing page, so the card, the landing page and the
 * product detail hero all show one consistent product.
 */
export const COVER_OVERRIDES: Record<string, string> = {
  "custom-baseball-cap-manufacturer": "/images/caps/cap-baseball-palm-house-front.webp",
  "custom-snapback-manufacturer": "/images/caps/cap-snapback-flat-brim-front.webp",
  "custom-bucket-hat-manufacturer": "/images/caps/cap-bucket-hat-front.webp",
  "custom-beanie-manufacturer": "/images/caps/cap-beanie-rib-knit-smiley-embroidery-front.webp",
};

/**
 * Shot-level swaps inside a headwear gallery. `null` drops a shot outright.
 *
 * The snapback set opened on a cap carrying another brand's wordmark — that one
 * is replaced. Its other shots (a printed interior, the rear closure, the mesh
 * back) are real product views and stay.
 *
 * The beanie set was shot on a warehouse shelf: stock boxes, water bottles and a
 * hand holding the cap. Two of those are dropped rather than replaced, because
 * the replacement candidates are multi-beanie lineup shots and a product detail
 * page should open on one hat, not a wall of them. Three clean views beat five
 * where two are unusable.
 *
 * Baseball and bucket were left alone: their four shots are one consistent set
 * of the same cap.
 *
 * Keyed by the catalogue path the scraper produced, so the CMS record and the
 * bundled JSON resolve to the same edit.
 */
export const GALLERY_SHOT_OVERRIDES: Record<string, Record<string, string | null>> = {
  "custom-snapback-manufacturer": {
    "/products/accessories/custom-snapback-manufacturer/img-1.jpg":
      "/images/caps/cap-snapback-black-white-puff-embroidery-front.webp",
  },
  "custom-beanie-manufacturer": {
    "/products/accessories/custom-beanie-manufacturer/img-2.jpg": null,
    "/products/accessories/custom-beanie-manufacturer/img-3.jpg": null,
    /* The last warehouse shot sat the cap on a shelving unit; a clean cuff-block
       photo reads better as the third view than a real shot with stock in frame. */
    "/products/accessories/custom-beanie-manufacturer/img-4.jpg":
      "/images/caps/beanie-flat-embroidery-cuff.webp",
  },
};

/** Apply the shot edits for one product, leaving every other path untouched. */
export function applyGalleryOverrides(slug: string, gallery: string[]): string[] {
  const edits = GALLERY_SHOT_OVERRIDES[slug];
  if (!edits) return gallery;
  return gallery.flatMap((src) => {
    if (!(src in edits)) return [src];
    const next = edits[src];
    return next ? [next] : [];
  });
}
