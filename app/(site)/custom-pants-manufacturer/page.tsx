import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { SITE_URL } from "@/lib/site";

export const revalidate = 600;

const PAGE_PATH = "/custom-pants-manufacturer";
const TITLE = "Custom Sweatpants Manufacturer | 350–450 GSM Fleece & Terry | MOQ 50";
const DESCRIPTION =
  "Custom sweatpants, joggers and shorts from 50 pcs: 350, 400, 420 and 450 gsm fleece and French terry, acid wash, snow wash, vintage dye, wide leg and straight leg. FOB Guangzhou.";

/** Real styles from the published catalogue, resolved by slug at request time. */
const FEATURED = [
  "23806-fleece-350gsm-straight-leg-sweatpants",
  "8821-heavy-350gsm-fleece-oversized-jogger",
  "23840-heavy-french-terry-400gsm-joggers",
  "1300-heavy-420-gsm-washed-cotton-terry-wide-leg-pants",
  "7719-cotton-terry-420gsm-snow-wash-sweatpants",
  "90989-heavy-450-gsm-terry-straight-wide-leg-pants",
  "2509-heavy-450-gsm-terry-breathable-casual-shorts",
  "1217-heavy-360-gsm-fleece-acid-wash-sweatpants",
  "1159-heavy-360-gsm-acid-wash-cotton-terry-5-shorts",
];

const config: LandingConfig = {
  eyebrow: "Custom sweatpants · 350–450 gsm · Blank wholesale",
  h1: "Custom Sweatpants & Pants Manufacturer",
  lead: "67 trouser styles, from a 240 gsm summer short up to a 450 gsm brushed terry straight leg. Fleece, French terry, joggers, wide-leg pants and shorts — cut to your fit, washed and finished in-house, from 50 pieces per style. Sweatpants are the one piece where the weight decides the entire silhouette: below 320 gsm they drape and cling, at 350–380 gsm they hold a clean straight leg, and from 420 gsm up they stand away from the body and read as a statement piece.",
  ctas: [
    { href: "/contact", label: "Request a quote" },
    { href: "/products/pants", label: "Browse all 67 styles" },
  ],
  specs: [
    { label: "Styles in line", value: "67" },
    { label: "Terry & fleece weight", value: "240–450 gsm" },
    { label: "Minimum order", value: "50 pcs" },
    { label: "Bulk lead time", value: "14–21 days" },
  ],
  intro: {
    title: "What Decides Whether a Sweatpant Looks Expensive",
    paragraphs: [
      "Three things, in this order: the weight of the fabric, the shape of the leg, and what happens to the waistband after ten washes. Print and embroidery sit on top of those and cannot rescue any of them.",
      "Our line runs 240 gsm to 450 gsm. The band buyers order most is 350–380 gsm — heavy enough for a straight leg to hang without collapsing, light enough to wear indoors. At 400 gsm and above the fabric starts to hold its own shape, which is what the wide-leg and boxy silhouettes are built on.",
      "The waist is where cheap sweatpants fail. A ribbed waistband with a real elastic core and a cotton drawcord keeps its tension; a folded-over band with a thin elastic goes slack and twists within a season. We build the ribbed version by default and spec the elastic by width, not by price.",
    ],
  },
  groups: [
    {
      title: "350 gsm fleece sweatpants",
      body: "Straight leg, oversized and jogger cuts in 350 gsm brushed fleece — the weight most private label programmes settle on.",
      href: "/products?cat=sweatpants",
    },
    {
      title: "400 gsm French terry joggers",
      body: "Loop-back terry at 400 gsm, unbrushed so it stays cool, with a tapered leg and ribbed cuff.",
      href: "/products?cat=sweatpants",
    },
    {
      title: "420–450 gsm heavy terry",
      body: "The top of the line. Dense brushed terry that holds a wide-leg shape and a sharp crease out of the wash.",
      href: "/products?cat=sweatpants",
    },
    {
      title: "Acid wash, snow wash and vintage dye",
      body: "Applied after sewing, so seams, hems and the waistband take colour unevenly — that is the effect, not a defect.",
      href: "/products?cat=sweatpants",
    },
    {
      title: "Wide-leg and straight-leg pants",
      body: "Deeper rise, wider sweep, longer inseam. Cut from the same terry and fleece weights as the joggers.",
      href: "/products?cat=sweatpants",
    },
    {
      title: "Shorts",
      body: "30 styles from 240 gsm quick-dry mesh to 450 gsm terry — 5-inch, 7-inch and long cuts, with or without lining.",
      href: "/products?cat=shorts",
    },
  ],
  weight: {
    title: "Weight and Hand Feel",
    note: "Send a reference pair and we will match the fabric weight and the hand feel before quoting. Two sweatpants at the same gsm can feel completely different depending on whether the inside is brushed, how dense the loop is, and whether the garment was washed after sewing.",
    rows: [
      { weight: "240–290 gsm", fabric: "Lightweight terry, waffle, quick-dry mesh", best: "Summer shorts, warm climates, travel and resort lines" },
      { weight: "290–350 gsm", fabric: "Mid-weight French terry, light fleece", best: "Core joggers and straight-leg sweatpants for retail" },
      { weight: "350–400 gsm", fabric: "Brushed fleece, heavy French terry", best: "The band most private label lines order — holds a clean leg" },
      { weight: "420–450 gsm", fabric: "Dense brushed cotton terry", best: "Wide-leg, boxy and statement pieces; stands off the body" },
    ],
    link: { href: "/fabrics", label: "See the terry and fleece we stock" },
  },
  finishing: {
    title: "Wash, Dye and Decoration",
    items: [
      { name: "Acid wash", body: "Pumice and chemical wash for a broken-in hand with strong contrast on the seams." },
      { name: "Snow wash", body: "Patchy, clouded fading across the leg — softer than acid wash, more even than spray." },
      { name: "Vintage dye & garment dye", body: "Piece-dyed after sewing so the waistband, drawcord and body settle at slightly different tones." },
      { name: "Spray dye", body: "Hand-sprayed gradients, so no two pairs match exactly." },
      { name: "Embroidery & appliqué", body: "Thigh, hip and cuff placements, up to 12 threads, plus chenille and felt patches." },
      { name: "Screen print", body: "Plastisol, water-based and discharge, up to 8 colours, front thigh and back leg." },
    ],
    link: { href: "/technology", label: "How our wash and print lines work" },
  },
  programs: [
    {
      title: "Custom sweatpants programme",
      body: "You supply a tech pack, a reference pair or a stock style to modify. We handle pattern making, grading, fit revision, fabric sourcing, wash, decoration and bulk. Best when the rise, the leg opening and the waistband are yours.",
      href: "/solutions",
      cta: "See cut & sew",
    },
    {
      title: "Blank & wholesale",
      body: "Undecorated sweatpants and shorts in bulk, one fabric lot across the order so colour stays consistent between sizes. Mixed sizes and colours in one order. Best when your printer needs blanks or you are testing a market before committing to a custom fit.",
      href: "/products?cat=sweatpants",
      cta: "View blank styles",
    },
  ],
  logisticsTitle: "MOQ, Sampling and Lead Time",
  logistics: [
    { label: "Minimum order", value: "50 pieces per style and colour, mixed sizes inside the 50." },
    { label: "Size range", value: "XS to 2XL on most styles, up to 4XL on request. Inseam and leg opening can be graded separately from the waist." },
    { label: "Sampling", value: "Sample from your tech pack or from a stock style, approved in writing before bulk starts. Wash and dye samples take longer than plain ones — we confirm the schedule first." },
    { label: "Bulk lead time", value: "14–21 days for plain sweatpants after sample approval. Acid wash, snow wash and garment dye add time on top, and we confirm the date before you commit." },
    {
      label: "Trims",
      value: "Drawcords, aglets, elastic, woven labels and hang tags handled in-house.",
      link: { href: "/labels-tags-packaging", label: "Custom sweatpants labels, hang tags and packaging" },
    },
    {
      label: "Shipping",
      value: "FOB Guangzhou, or to a forwarder you nominate. Export documents prepared by us.",
      link: { href: "/global-shipping", label: "Shipping options for sweatpants samples and production" },
    },
  ],
  productsTitle: "Start From These Styles",
  productsNote:
    "Nine of the 67 trousers in production, spanning 350 gsm through 450 gsm. Any of them can change fabric, weight, rise, leg opening, waistband and decoration.",
  productsLink: { href: "/products/pants", label: "See all 67 trouser styles" },
  faqHeading: "Custom Sweatpants FAQ",
  faqs: [
    {
      q: "Can you make 400 gsm sweatpants?",
      a: "Yes. We run 400 gsm French terry joggers and 400 gsm polar fleece joggers as stock styles, and 400 gsm sits inside the 350–450 gsm band we produce regularly.",
    },
    {
      q: "What is the heaviest sweatpants you make?",
      a: "450 gsm brushed cotton terry in a straight-leg and wide-leg cut. The stock line runs 240–450 gsm, and the band most brands order is 350–380 gsm.",
    },
    {
      q: "What is the difference between fleece and French terry sweatpants?",
      a: "Fleece has the inside brushed for warmth and a softer hand; French terry keeps the loop-back structure, so it stays cooler, drapes more and takes garment dye more evenly. Same outside, different inside.",
    },
    {
      q: "What is your minimum order for custom sweatpants?",
      a: "50 pieces per style and colour, with mixed sizes allowed inside the 50. Shorts follow the same rule.",
    },
    {
      q: "Can you copy the rise and leg opening of a pair I already sell?",
      a: "Yes — send the pair or a measured spec sheet. We grade the rise, inseam and leg opening separately, so a wide leg does not simply mean a larger waist.",
    },
    {
      q: "How do you get the faded, washed look on sweatpants?",
      a: "Acid wash, snow wash, spray dye or garment dye, applied after sewing. Because the waistband, drawcord and seams absorb dye differently, each pair comes out slightly uneven — that is the effect, not a defect.",
    },
    {
      q: "Do you sell blank sweatpants without a logo?",
      a: "Yes. Blank wholesale is a separate programme from custom, using the same fabrics and the same 240–450 gsm weights.",
    },
    {
      q: "How long does sweatpants production take?",
      a: "14–21 days after sample approval for plain styles. Wash and dye add time on top, and we confirm the schedule before you commit.",
    },
  ],
  relatedTitle: "Keep Reading",
  related: [
    { href: "/blog/how-to-start-a-clothing-brand", label: "How to start a clothing brand" },
    { href: "/blog/how-to-find-a-clothing-manufacturer", label: "How to find a clothing manufacturer" },
    { href: "/blog/what-is-french-terry-fabric", label: "What is French terry fabric" },
    { href: "/blog/what-is-gsm-in-fabric", label: "What GSM means in fabric weight" },
    { href: "/custom-hoodie-manufacturer", label: "Custom hoodie manufacturer" },
    { href: "/t-shirt-manufacturer", label: "T-shirt manufacturer" },
    { href: "/custom-streetwear-manufacturer", label: "Custom streetwear manufacturer" },
    { href: "/manufacturing", label: "Our production process" },
  ],
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: landingAlternates(PAGE_PATH, PAGE_PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PAGE_PATH}` },
};

export default async function CustomPantsManufacturerPage() {
  const all = await getPublicProducts();
  const products = FEATURED.map((slug) => all.find((product) => product.slug === slug)).filter(
    (product) => product !== undefined,
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: config.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Custom Sweatpants & Pants Manufacturer", item: `${SITE_URL}${PAGE_PATH}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryLanding config={config} products={products} />
    </>
  );
}
