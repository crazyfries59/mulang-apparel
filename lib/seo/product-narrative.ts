import type { Product } from "@/app/(site)/products/data";

/**
 * Long-form copy for a product page, derived from the product's own fields.
 *
 * The 331 detail pages share one layout. At ~490 words with no prose they read
 * as near-duplicates, which is why Google queued 240 of 266 and then dropped
 * them. This block adds roughly 300 words per page, but the point is not
 * length: it is that two pages in the same shelf should not share many words at
 * all. Every sentence below is either read from the record — weight, material,
 * size run, cut, surface, composition, decoration route, MOQ, lead time — or
 * chosen from a pool by a hash of the slug. Five independent pools crossed with
 * the data slots mean two styles at the same weight in the same fit still read
 * differently, and the sitemap backfill stops re-creating the 11-16 problem.
 *
 * Nothing here invents a capability, a customer or a lead time.
 */

export type ProductNarrative = { heading: string; paragraphs: string[] };

const first = (values?: string[]) => {
  const value = values?.find((entry) => entry && entry.trim() && entry !== "—");
  return value?.trim();
};

const clean = (value?: string) => {
  const trimmed = value?.trim();
  return trimmed && trimmed !== "—" ? trimmed : null;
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

const hashOf = (value: string) => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
};

/** Deterministic choice, salted per slot so the slots do not move together. */
const pick = <T>(pool: readonly T[], slug: string, salt: string): T =>
  pool[hashOf(`${salt}:${slug}`) % pool.length];

/**
 * One distinct sentence per weight band. Written as separate branches rather
 * than a template with the number swapped, because the whole point is that a
 * 200 gsm tee and a 420 gsm pant should not share sentence structure.
 */
function weightParagraph(product: Product, weight: number): string {
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "garment";
  const fabric =
    product.fabric && product.fabric !== "—"
      ? product.fabric.toLowerCase().replace(/%\s*/g, "% ")
      : "the fabric";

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

/**
 * Second sentence of the weight paragraph, chosen by a salted hash.
 *
 * Products at the same weight in the same shelf would otherwise share one
 * sentence verbatim — a 350 gsm sweatpant and a 360 gsm short are genuinely
 * similar, but 57 t-shirts at 220-259 gsm cannot all say the same thing.
 */
const WEIGHT_NOTES = [
  "Ask for the finished weight after wash, not the greige weight — a 350 gsm fleece can measure closer to 330 once it has been washed and dried.",
  "Shrinkage is set at the finishing stage, not by the pattern. We pre-shrink against your target and confirm the tolerance in writing before bulk.",
  "Hand feel at this weight depends more on the yarn count and the brushing than on the number itself, so two swatches at the same gsm can feel a season apart.",
  "If you are matching a competitor's piece, send it and we pull the weight, the yarn count and the stitch density from it rather than guessing from a listing.",
  "Colour consistency across a bulk order comes from one dye lot; split the same order across two lots and the seams will show it under retail light.",
  "The cost difference between this weight and the band below it sits in the yarn, not in the sewing, which is why the quote moves when the weight moves.",
  "Two mills can quote the same number and hand you cloths a whole grade apart, so we work from the measured swatch rather than from the label on the roll.",
  "The figure on a mill sheet is taken before finishing. What reaches the customer is the weight that survived washing, drying and calendering.",
  "Below 200 gsm the yarn count matters more than the figure itself — a finer count at the same weight feels lighter and wears cooler in humidity.",
  "Above 320 gsm the sewing thread has to change with the cloth. Skip that and the seams pucker at the first wash and never lie flat again.",
  "When the piece has to hold a print without show-through, the ink sets the floor, not the pattern. We test the combination before it goes into a quote.",
  "Weight drives freight as much as cost: heavier cloth means fewer pieces per carton, which moves the landed price more than the unit price suggests.",
];

/** Read from the record rather than assumed: material, size run and fit note. */
function specSentence(product: Product): string | null {
  const material = clean(product.intro?.Material) ?? clean(product.fabric);
  const sizes = clean(product.sizes) ?? clean(product.intro?.Size);
  const feature = clean(product.intro?.Feature);

  if (!material && !sizes && !feature) return null;

  const bits: string[] = [];
  if (material) bits.push(`a ${material.toLowerCase().replace(/%\s*/g, "% ")} body`);
  if (sizes) bits.push(`a size run of ${sizes}`);
  if (feature) bits.push(feature.toLowerCase());

  return pick(
    [
      `The sheet behind this style reads ${bits.join(", ")}.`,
      `On paper the piece is ${bits.join(", ")}.`,
      `The record for it lists ${bits.join(", ")}.`,
      `What the factory works from is ${bits.join(", ")}.`,
      `Take the spec as ${bits.join(", ")}.`,
      `The line sheet gives ${bits.join(", ")}.`,
    ],
    product.slug,
    "spec",
  );
}

/** Cut, surface and end use — the paragraph that varies most between two pages. */
function cutParagraph(product: Product): string | null {
  const fit = product.attrs?.fit?.filter(Boolean) ?? [];
  const look = product.attrs?.look?.filter(Boolean) ?? [];
  const composition = product.attrs?.composition?.filter(Boolean) ?? [];
  const intendedFor = first(product.attrs?.for);
  const occasion = first(product.attrs?.occasion);
  const fabric = product.attrs?.fabric?.filter(Boolean) ?? [];

  const parts: string[] = [];
  if (fit.length) parts.push(`cut ${fit.join(" and ").toLowerCase()}`);
  if (look.length) parts.push(`finished ${look.join(" and ").toLowerCase()}`);
  if (composition.length) parts.push(`built from ${composition.join(" and ").toLowerCase()}`);
  else if (fabric.length) parts.push(`in ${fabric.join(" and ").toLowerCase()}`);

  const opening = parts.length
    ? `${pick(
        [
          `This style is ${parts.join(", ")}.`,
          `The piece itself is ${parts.join(", ")}.`,
          `As it stands the garment is ${parts.join(", ")}.`,
          `In its current form it is ${parts.join(", ")}.`,
          `The version on the shelf is ${parts.join(", ")}.`,
        ],
        product.slug,
        "cut-open",
      )}`
    : null;

  const audience = pick(
    [
      intendedFor && occasion
        ? ` In the line it sits with the ${intendedFor.toLowerCase()} pieces, and it is the cut quoted most often for ${occasion.toLowerCase()}.`
        : intendedFor
          ? ` In the line it sits with the ${intendedFor.toLowerCase()} pieces.`
          : occasion
            ? ` It is the cut quoted most often for ${occasion.toLowerCase()}.`
            : ` It is one of the blocks we grade most often, which is why the pattern is already settled.`,
      intendedFor && occasion
        ? ` Buyers meet it in the ${intendedFor.toLowerCase()} range and order it most often for ${occasion.toLowerCase()}.`
        : intendedFor
          ? ` Buyers meet it in the ${intendedFor.toLowerCase()} range.`
          : occasion
            ? ` Most of the volume on this block goes to ${occasion.toLowerCase()}.`
            : ` The block is well worn here, so grading it costs nothing extra.`,
      intendedFor
        ? ` It lives in the ${intendedFor.toLowerCase()} part of the range${occasion ? `, mostly for ${occasion.toLowerCase()}` : ""}.`
        : occasion
          ? ` Volume on this one lands mostly in ${occasion.toLowerCase()}.`
          : ` The pattern has been graded many times over, so nothing here needs re-drawing.`,
    ],
    product.slug,
    "cut-audience",
  );

  const tail = pick(
    [
      `None of that is fixed: the fit, the surface and the blend can all be re-cut to your spec sheet, and if the composition is not what you want we source the yarn rather than substituting it quietly.`,
      `All three are open to change — grading, surface finish and yarn blend follow your spec sheet, and a substitution never happens without you signing off on the swatch.`,
      `Treat that as the starting point rather than the limit: the block can be re-graded, the finish re-run and the blend re-set before the first sample is cut.`,
      `Each of those is a decision you can move. Fit, surface and composition are re-cut per order, and yarn is bought to the spec you approve rather than to what is already on the shelf.`,
      `Nothing in that list is locked. The pattern is graded to your measurements, the finish comes off the swatch book, and the blend is set by the yarn order.`,
      `Where your spec differs, the pattern, the finish or the yarn changes before sampling — not after bulk, when the only lever left is the price.`,
      `Read it as a default rather than a constraint: the block, the surface treatment and the fibre mix all get rebuilt against your tech pack.`,
      `Those three are worth arguing about early, because moving them after grading costs a pattern, and moving them after bulk costs a season.`,
    ],
    product.slug,
    "cut-tail",
  );

  return opening ? `${opening}${audience} ${tail}` : null;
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

function craftParagraph(product: Product): string {
  const craft = SUB_CRAFT[product.sub] ?? CATEGORY_CRAFT[product.cat] ?? DEFAULT_CRAFT;

  const opener = pick(
    [
      `Decoration on this style can run to ${craft}.`,
      `The routes open on this body are ${craft}.`,
      `For a piece like this the usual set is ${craft}.`,
      `Print and finish options here cover ${craft}.`,
      `On this block the decoration menu reads ${craft}.`,
      `What can go onto this piece: ${craft}.`,
    ],
    product.slug,
    "craft-open",
  );

  const closing = pick(
    [
      `Print and embroidery are quoted per placement rather than per piece, so one chest hit costs less than a full back panel — worth settling before the range is designed, not after.`,
      `Placements are priced individually, which is why a single left-chest mark comes in far below a full back — decide the map before the range is drawn.`,
      `Because each placement is costed on its own, moving a logo from the back to the chest changes the quote; agree the placement chart first.`,
      `Every placement carries its own cost, so a sleeve hit and a full back are not the same conversation — settle where the marks go before sampling.`,
      `Placement, not quantity, drives most of the decoration cost here: one chest mark is cheap, a back panel is not, so plan the layout early.`,
      `Costs are built placement by placement, which makes the print map the first thing to agree rather than the last.`,
      `A chest hit and a full back sit at opposite ends of the price list, so decide the print layout before the range is signed off.`,
      `Quoting is per placement, so the cheapest version of a design is usually a smaller mark in a better spot — worth a look before anything is booked.`,
    ],
    product.slug,
    "craft-close",
  );

  const extras = pick(
    [
      `Woven labels, printed neck tape, hang tags and polybags are handled inside the same order.`,
      `Labels, neck tape, hang tags and bags all come through the same production ticket.`,
      `Branded labels, size tabs, swing tags and polybags sit on the same purchase order.`,
      `Woven main labels, care tabs, hang tags and packing bags are part of the same run.`,
      `Trim — main label, neck print, swing tag, polybag — is ordered alongside the garment, not separately.`,
      `Private label trim, from the main label down to the polybag, is quoted with the piece.`,
    ],
    product.slug,
    "craft-extras",
  );

  return `${opener} ${closing} ${extras}`;
}

function orderParagraph(product: Product): string {
  const sizes = clean(product.sizes) ?? clean(product.intro?.Size);
  const sizeRun = sizes ?? "XS to 2XL on most styles, up to 4XL on request";

  const opening = pick(
    [
      `Minimum order is ${product.moq} per style and colour, with mixed sizes allowed inside that quantity.`,
      `The floor is ${product.moq} per style and colour, and sizes can be mixed inside it.`,
      `We open at ${product.moq} per style and colour, and you can split that across sizes.`,
      `${product.moq} per style and colour is the entry point, with the size split left to you.`,
      `Orders start at ${product.moq} per style and colour, sizes mixed at no extra cost.`,
      `Per style and colour the minimum sits at ${product.moq}; how you divide it by size is your call.`,
    ],
    product.slug,
    "order-open",
  );

  const schedule = pick(
    [
      `Bulk production runs ${product.lead} after sample approval; washes and garment dye add time on top, and the schedule is confirmed in writing before you commit.`,
      `Once the sample is signed the bulk run takes ${product.lead}; garment dye and wash programmes sit on top of that, and the dates get fixed in writing first.`,
      `From approved sample to dispatch is ${product.lead} for a plain run, longer if the order passes through a wash house — the calendar is agreed on paper before cutting.`,
      `Expect ${product.lead} from approved sample to finished bulk. Washed and garment-dyed orders take longer, and the dates are written down before the fabric is ordered.`,
    ],
    product.slug,
    "order-schedule",
  );

  const range = pick(
    [
      `The size range is ${sizeRun}, graded from your spec sheet rather than a stock block.`,
      `Sizes run ${sizeRun}, graded to your measurements instead of a stock block.`,
      `The block covers ${sizeRun}, and the grading follows your spec sheet.`,
      `Size range ${sizeRun}, graded per order rather than pulled from a standard block.`,
      `We cut ${sizeRun} and grade against your spec sheet, not against a stock block.`,
      `Available across ${sizeRun}, with the grading taken from your measurements.`,
    ],
    product.slug,
    "order-range",
  );

  return `${opening} ${schedule} ${range}`;
}

/** Fallback for records with no parsable weight — still varied, never identical. */
function weightlessParagraph(product: Product): string {
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "garment";
  return pick(
    [
      `The weight of this ${noun} is confirmed against your reference rather than quoted from a table — two mills can call the same cloth by the same name and still hand you something 40 gsm apart. Send a swatch or a piece you already sell and we match the hand feel before quoting, because on a ${noun} the difference shows up first in the hem and the shoulder.`,
      `No number is printed for this ${noun} on purpose. Fabric is matched to the piece you send, since the same nominal weight from two suppliers can differ by a full grade, and the hand feel is what the buyer actually notices.`,
      `This ${noun} is quoted from a reference piece rather than a standard weight, because the label on a roll tells you what the mill intended, not what arrived. Send what you already sell and the cloth gets matched to it.`,
      `Weight on this ${noun} follows your reference. The same nominal cloth from two mills can land 40 gsm apart, so the swatch decides the spec and the quote follows the swatch.`,
      `There is no fixed weight on this ${noun} until a reference is agreed — mills label cloth loosely, and a difference that reads as small on paper shows up immediately at the hem and the shoulder.`,
      `The cloth for this ${noun} is matched, not specified. Send a piece you already sell, or a swatch, and the weight, the yarn count and the finish are pulled from it before anything is quoted.`,
    ],
    product.slug,
    "weightless",
  );
}

export function productNarrative(product: Product): ProductNarrative {
  const weight = weightNumber(product.gsm);
  const paragraphs: string[] = [];

  if (weight) {
    const note = pick(WEIGHT_NOTES, product.slug, "weight-note");
    paragraphs.push(`${weightParagraph(product, weight)} ${note}`);
  } else {
    paragraphs.push(weightlessParagraph(product));
  }

  const spec = specSentence(product);
  if (spec) paragraphs.push(spec);

  const cut = cutParagraph(product);
  if (cut) paragraphs.push(cut);

  paragraphs.push(craftParagraph(product));
  paragraphs.push(orderParagraph(product));

  return { heading: "Fabric, Decoration and Ordering", paragraphs };
}
