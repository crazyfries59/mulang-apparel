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
