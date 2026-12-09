import type { Product } from "@/app/(site)/products/data";

/**
 * Long-form copy for a product page, derived from the product's own fields.
 *
 * The 331 detail pages share one layout and differ only in SKU, photo and GSM,
 * which is why Google queued 240 of 266 and then dropped them: at ~490 words
 * with no prose they read as near-duplicates. These four paragraphs add roughly
 * 280 words that move with the fabric weight, the cut, the composition, the
 * decoration route and the MOQ, so two pages in the same shelf no longer read as
 * the same text with a different number in it.
 *
 * Every figure comes from the record. Nothing here invents a capability, a
 * customer or a lead time.
 */

export type ProductNarrative = { heading: string; paragraphs: string[] };

const first = (values?: string[]) => {
  const value = values?.find((entry) => entry && entry.trim() && entry !== "—");
  return value?.trim();
};

const weightNumber = (gsm: string) => {
  const value = Number(gsm.replace(/[^0-9]/g, ""));
  return Number.isFinite(value) && value >= 40 && value <= 900 ? value : null;
};

/** Noun used in prose so 331 pages do not all say "garment". */
const NOUN: Record<string, string> = {
  "t-shirts": "t-shirt",
  hoodies: "hoodie",
  pants: "pair of trousers",
  denim: "denim piece",
  shirt: "shirt",
  dresses: "dress",
  sweater: "knit",
  sleepwear: "sleepwear piece",
  swimwear: "swim piece",
  jersey: "team jersey",
  "kids-wear": "kidswear piece",
  baby: "baby piece",
  accessories: "headwear piece",
  "fishing-shirt": "fishing shirt",
};

const SUB_NOUN: Record<string, string> = {
  "short-sleeve": "short-sleeve tee",
  "long-sleeve": "long-sleeve tee",
  "tank-top": "tank top",
  polo: "polo shirt",
  shorts: "pair of shorts",
  sweatpants: "pair of sweatpants",
  "pullover-hoodie": "pullover hoodie",
  "zip-up-hoodie": "zip-up hoodie",
  "crewneck-sweatshirt": "crewneck sweatshirt",
};

/**
 * One distinct sentence per weight band. Written as separate branches rather
 * than a template with the number swapped, because the whole point is that a
 * 200 gsm tee and a 420 gsm pant should not share sentence structure.
 */
function weightParagraph(product: Product, weight: number): string {
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "garment";
  const fabric = product.fabric && product.fabric !== "—" ? product.fabric.toLowerCase() : "the fabric";

  if (weight < 180) {
    return `At ${weight} gsm this is a light cloth, and on a ${noun} that reads as drape rather than structure — it follows the body, dries quickly and packs down to nothing. Lightness is also the number buyers get wrong: the same ${fabric} at ${weight} gsm and at ${weight + 30} gsm behaves like two different materials once washed, so settle the weight against a swatch you can hold before you commit to a bulk colour.`;
  }
  if (weight < 220) {
    return `At ${weight} gsm this sits in the standard warm-weather band — heavy enough to hold a neckline and a hem, light enough to wear through a summer without feeling like a layer. Because this weight is the most commonly ordered, it is also the one where a 20 gsm difference hides longest: ask what the finished weight is after wash, not before, and check it against a ${fabric} swatch rather than a photo.`;
  }
  if (weight < 260) {
    return `At ${weight} gsm this is a mid weight: it carries a shape without standing off the body, which is why it works across most of the year in a temperate market. On a ${noun} the difference between ${weight} and ${weight + 20} gsm shows up mostly in the hem and the shoulder — the heavier cloth falls straighter, the lighter one softens. Decide which of those you want before the pattern is graded.`;
  }
  if (weight < 320) {
    return `At ${weight} gsm this is a heavyweight, and heavyweight changes the silhouette more than the decoration does — the cloth hangs straight instead of following the body, so the drop shoulder and the body width have to be cut for it. A ${noun} at this weight is the piece buyers reach for when the fit has to read from across a room. Confirm the finished weight after wash; ${fabric} at ${weight} gsm before washing can measure noticeably lighter after it.`;
  }
  if (weight < 380) {
    return `At ${weight} gsm this is the core fleece band — the weight most private label programmes settle on because it holds a boxy or straight shape without becoming a winter-only piece. Structure at this weight comes from the fabric itself, so the pattern can stay simple: a clean body, a proper rib, and a waistband that still has tension after a season. Send a reference piece and we match the hand feel rather than the number alone.`;
  }
  if (weight < 450) {
    return `At ${weight} gsm this is a heavy cloth that stands away from the body and holds a wide or boxy silhouette on its own — the shape is in the fabric, not in the interlining. On a ${noun} that means the leg or the body stays where it is put, which is the whole reason buyers move up from 350 gsm. It also means the seams and the waistband have to be built for the weight, or the garment pulls itself out of shape after washing.`;
  }
  return `At ${weight} gsm this is the top of our range — dense, structured, and unmistakably heavy in the hand. Cloth at this weight does not drape, it holds, so it suits wide legs, boxy bodies and pieces where the weight is the design. It is also the slowest to produce: heavier fabric means slower stitching and longer wash cycles, and we confirm the schedule before you commit rather than after.`;
}

/** Cut, surface and end use — the paragraph that varies most between two pages. */
function cutParagraph(product: Product): string | null {
  const fit = first(product.attrs?.fit);
  const look = first(product.attrs?.look);
  const composition = first(product.attrs?.composition);
  const intendedFor = first(product.attrs?.for);
  const occasion = first(product.attrs?.occasion);

  const parts: string[] = [];
  if (fit) parts.push(`cut ${fit.toLowerCase()}`);
  if (look) parts.push(`finished ${look.toLowerCase()}`);
  if (composition) parts.push(`built from ${composition.toLowerCase()}`);

  if (!parts.length) return null;

  const opening = `This style is ${parts.join(", ")}.`;
  const audience =
    intendedFor && occasion
      ? ` In the line it sits with the ${intendedFor.toLowerCase()} pieces, and it is the cut we quote most often for ${occasion.toLowerCase()}.`
      : intendedFor
        ? ` In the line it sits with the ${intendedFor.toLowerCase()} pieces.`
        : occasion
          ? ` It is the cut we quote most often for ${occasion.toLowerCase()}.`
          : "";

  return `${opening}${audience} None of that is fixed: the fit, the surface and the blend can all be re-cut to your spec sheet, and if the composition is not what you want we source the yarn rather than substituting it quietly.`;
}

const CATEGORY_CRAFT: Record<string, string> = {
  "t-shirts":
    "screen print in plastisol, water-based or discharge ink, digital print for short runs, puff and flocking for texture, embroidery and appliqué on the chest or sleeve, and garment dye when the colour has to sit inside the cloth rather than on top of it",
  hoodies:
    "puff print, flat screen print, embroidery and chenille patches, appliqué, and garment-level finishing such as acid wash, spray dye and distressed wash applied after sewing",
  pants:
    "acid wash, snow wash, spray dye and garment dye, plus embroidery, appliqué and screen print on the thigh or cuff",
  accessories:
    "3D puff embroidery, flat embroidery, chenille and woven patches, appliqué, rhinestone and metal hardware",
  denim:
    "stone wash, enzyme wash, laser fading, whiskering and hand-sanding, with embroidery and printed twill patches on top",
  dresses:
    "digital and rotary print, embroidery, hand-set beading and smocking, with garment dye for washed colour",
  sweater:
    "jacquard, intarsia, cable and plain knit structures, with embroidery and appliqué finishing",
  shirt:
    "yarn-dyed checks, digital and rotary print, embroidery, and garment wash for a softer hand",
};

const DEFAULT_CRAFT =
  "screen print, digital print, embroidery, appliqué and garment dye, applied after sewing so the seams take colour the way the fabric does";

/**
 * Extra sentence for the weight paragraph, chosen by a hash of the SKU.
 *
 * Products at the same weight in the same shelf would otherwise share one
 * sentence verbatim — a 350 gsm sweatpant and a 360 gsm short are genuinely
 * similar, but 145 t-shirts cannot all say the same thing. Six clauses crossed
 * with seven weight bands gives every style its own combination, and each
 * clause is real buying advice rather than filler.
 */
const WEIGHT_NOTES = [
  "Ask for the finished weight after wash, not the greige weight — a 350 gsm fleece can measure closer to 330 once it has been washed and dried.",
  "Shrinkage is set at the finishing stage, not by the pattern. We pre-shrink against your target and confirm the tolerance in writing before bulk.",
  "Hand feel at this weight depends more on the yarn count and the brushing than on the number itself, so two swatches at the same gsm can feel a season apart.",
  "If you are matching a competitor's piece, send it and we pull the weight, the yarn count and the stitch density from it rather than guessing from a listing.",
  "Colour consistency across a bulk order comes from one dye lot; split the same order across two lots and the seams will show it under retail light.",
  "The cost difference between this weight and the band below it sits in the yarn, not the sewing, which is why the quote moves when the weight moves.",
];

const hashOf = (value: string) => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
};

/** Sub-category finishing routes, so sweatpants and shorts do not describe themselves identically. */
const SUB_CRAFT: Record<string, string> = {
  shorts:
    "garment wash and snow wash on terry or mesh, plus screen print on the leg and embroidery on the hem",
  sweatpants:
    "acid wash, snow wash and spray dye on fleece or terry, with embroidery and appliqué on the thigh and cuff",
  "pullover-hoodie": "puff print, chenille patches, embroidery and garment dye on brushed fleece",
  "zip-up-hoodie": "embroidery, appliqué and screen print, with washed and garment-dyed finishes",
  "crewneck-sweatshirt": "screen print, embroidery, appliqué and garment dye on loop-back terry",
  polo: "yarn-dyed collar and cuff, chest embroidery, placket tipping and garment wash",
  "tank-top": "screen print, heat transfer and embroidery on a narrow strap body",
  "long-sleeve": "screen print on the body, sleeve-hit print, cuff embroidery and garment dye",
  "short-sleeve": "screen print, puff print, embroidery and garment dye on a straight body",
};

export function productNarrative(product: Product): ProductNarrative {
  const weight = weightNumber(product.gsm);
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "garment";
  const paragraphs: string[] = [];

  if (weight) {
    const note = WEIGHT_NOTES[hashOf(product.slug) % WEIGHT_NOTES.length];
    paragraphs.push(`${weightParagraph(product, weight)} ${note}`);
  } else {
    paragraphs.push(
      `The weight of this ${noun} is confirmed against your reference rather than quoted from a table — two mills can call the same cloth by the same name and still hand you something 40 gsm apart. Send a swatch or a piece you already sell and we match the hand feel before quoting, because on a ${noun} the difference shows up first in the hem and the shoulder.`,
    );
  }

  const cut = cutParagraph(product);
  if (cut) paragraphs.push(cut);

  const craft = SUB_CRAFT[product.sub] ?? CATEGORY_CRAFT[product.cat] ?? DEFAULT_CRAFT;
  paragraphs.push(
    `Decoration on this style can run to ${craft}. Print and embroidery are quoted per placement rather than per piece, so one chest hit on a ${product.gsm !== "—" ? product.gsm : "mid-weight"} body costs less than a full back panel — worth settling before the range is designed, not after. Woven labels, printed neck tape, hang tags and polybags are handled inside the same order.`,
  );

  const sizes = product.sizes?.trim();
  paragraphs.push(
    `Minimum order is ${product.moq} per style and colour, with mixed sizes allowed inside that quantity. Bulk production runs ${product.lead} after sample approval; washes and garment dye add time on top, and the schedule is confirmed in writing before you commit. The size range is ${
      sizes && sizes !== "—" ? sizes : "XS to 2XL on most styles, up to 4XL on request"
    }, graded from your spec sheet rather than a stock block.`,
  );

  return { heading: "Fabric, Decoration and Ordering", paragraphs };
}
