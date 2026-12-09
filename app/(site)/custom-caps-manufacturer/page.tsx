import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { SITE_URL } from "@/lib/site";

export const revalidate = 600;

const PAGE_PATH = "/custom-caps-manufacturer";
const TITLE = "Custom Caps Manufacturer in China | Hats & Beanies";
const DESCRIPTION =
  "Custom caps from 100 pcs: 6-panel baseball caps, snapbacks, bucket hats and beanies. 3D puff embroidery, woven patches and private label. FOB Guangzhou.";

/** The four headwear blocks we actually run, resolved by slug. */
const FEATURED = [
  "custom-baseball-cap-manufacturer",
  "custom-snapback-manufacturer",
  "custom-bucket-hat-manufacturer",
  "custom-beanie-manufacturer",
];

const config: LandingConfig = {
  eyebrow: "Headwear OEM · Private label · Embroidery",
  h1: "Custom Caps Manufacturer",
  lead: "We make headwear in Guangzhou on the same floor as our knitwear: 6-panel baseball caps, flat-brim snapbacks, bucket hats and knit beanies, decorated with 3D puff embroidery, flat embroidery, woven patches or screen print. Private label runs start at 100 pieces per style in mixed sizes, adult and kids, and OEM programmes work from your tech pack or a sample you post us.",
  ctas: [
    { href: "/contact", label: "Request a cap quote" },
    { href: "/products?cat=accessories", label: "Browse headwear styles" },
  ],
  specs: [
    { label: "Headwear blocks", value: "4" },
    { label: "Minimum order", value: "100 pcs" },
    { label: "Bulk lead time", value: "21–30 days" },
    { label: "Main decoration", value: "3D puff embroidery" },
  ],
  /* Twelve blocks from current production, shown straight under the hero:
     buyers judge headwear on shape first, so the pictures do the selling and
     the copy below explains what the pictures cannot show. */
  styleWall: {
    title: "Headwear from the line",
    note: "Six-panel caps, truckers, snapbacks, bucket hats and knits — current production, not renders.",
    shots: [
      { src: "/images/caps/cap-6panel-navy-script-embroidery-front.webp", alt: "Navy six-panel baseball cap with yellow script embroidery on the front panel" },
      { src: "/images/caps/cap-baseball-red-3d-embroidery-front.webp", alt: "Red structured baseball cap with white 3D puff lettering" },
      { src: "/images/caps/cap-trucker-teal-black-puff-embroidery-front.webp", alt: "Teal and black trucker cap with 3D puff embroidery and mesh back panels" },
      { src: "/images/caps/cap-snapback-black-white-puff-embroidery-front.webp", alt: "Black flat-brim snapback cap with white 3D puff lettering across the front" },
      { src: "/images/caps/cap-blank-trucker-olive-mesh-back.webp", alt: "Blank olive six-panel cap with a mesh back, ready for private label" },
      { src: "/images/caps/baseball-cap-front-panel-dart-red.webp", alt: "Red five-panel cap with a front-panel dart and flag embroidery" },
      { src: "/images/caps/cap-rhinestone-embroidery-black-front.webp", alt: "Black cap with rhinestone studs forming a cursive letter on the front panel" },
      { src: "/images/caps/cap-puff-embroidery-dusty-brown-front.webp", alt: "Dusty brown six-panel cap with raised 3D puff embroidery and crystal speckles" },
      { src: "/images/caps/cap-bucket-hat-front.webp", alt: "Orange bucket hat with a short downturned brim and a flat embroidered mark" },
      { src: "/images/caps/cap-bucket-orange-embroidered-side.webp", alt: "Orange custom bucket hat with embroidered badges on the crown and brim" },
      { src: "/images/caps/cap-beanie-rib-knit-smiley-embroidery-front.webp", alt: "Blue rib-knit beanie with a flat embroidered smiley on the cuff" },
      { src: "/images/caps/cap-baseball-navy-embroidery-side.webp", alt: "Navy baseball cap seen from the side, showing side-panel embroidery" },
    ],
  },
  intro: {
    title: "What a Cap Manufacturer Has to Get Right",
    paragraphs: [
      "A cap looks simple and behaves like a precise product. Six panels have to meet at a point that sits on the crown instead of twisting to one side, the front panel needs enough body to carry 3D embroidery without collapsing, and the sweatband has to hold the finished circumference after the fabric is washed. Those are pattern decisions, made before the first cut.",
      "Decoration changes the garment more than buyers expect. Puff embroidery adds height to a panel graded flat, a leather patch sewn across a seam moves the brim, and metal eyelets or a heavier buckle decide whether a cap reads premium or cheap. On a cap the logo is 40% of the product. We run headwear beside our jersey and fleece lines, so caps, tees and hoodies in one drop share threads, labels and packing spec.",
    ],
  },
  groups: [
    {
      title: "6-panel baseball caps",
      body: "Structured or unstructured, curved brim, cotton twill or brushed cotton, with a plastic snap, metal buckle or strapback closure.",
      href: "/products/custom-baseball-cap-manufacturer",
      img: "/images/caps/cap-baseball-palm-house-front.webp",
      alt: "Red six-panel baseball cap with flat embroidery on the front panel",
    },
    {
      title: "Flat-brim snapbacks",
      body: "Wider flat brim, higher crown and a plastic snapback closure, built for large front embroidery and flat-stitch blocks.",
      href: "/products/custom-snapback-manufacturer",
      img: "/images/caps/cap-snapback-black-yellow-front.webp",
      alt: "Black flat-brim snapback cap with a yellow brim and embroidered front mark",
    },
    {
      title: "Bucket hats",
      body: "Short or wide downturned brim in cotton, canvas or pigment-dyed fabric. Reversible and packable versions drop the interlining on one side.",
      href: "/products/custom-bucket-hat-manufacturer",
      img: "/images/caps/cap-bucket-orange-badges-front.webp",
      alt: "Orange custom bucket hat with embroidered badges around the crown",
    },
    {
      title: "Knit beanies",
      body: "Rib-knit or cable-knit cuffs in acrylic and wool blends, with woven labels, leather tabs or cuff embroidery. Cuff length and stretch are specified, not assumed.",
      href: "/products/custom-beanie-manufacturer",
      img: "/images/caps/beanie-flat-embroidery-cuff.webp",
      alt: "Four rib-knit beanies with single-colour flat embroidery on the cuffs",
    },
    {
      title: "Dad caps & 5-panel",
      body: "Soft, unstructured, low-profile. Usually garment washed for a worn hand feel, with a fabric strap and metal slider instead of plastic snaps. Camper and five-panel blocks run on the same line.",
      href: "/products?cat=accessories",
      img: "/images/caps/cap-snapback-flat-brim-front.webp",
      alt: "Black low-profile five-panel cap with a flat brim and a rear strap closure",
    },
    {
      title: "Trims & hardware",
      body: "Woven and leather patches, metal eyelets, custom buckles, drawcords and interior taping — the parts that separate a retail cap from a giveaway.",
      href: "/labels-tags-packaging",
      img: "/images/caps/cap-trucker-tan-round-patch-side.webp",
      alt: "Trucker cap with a round woven patch on the front and a tan brim",
    },
  ],
  weight: {
    title: "Cap Fabric and Structure — What to Pick",
    note: "Send a cap you already sell and we match the hand feel, crown height and brim stiffness before sampling. Crown height and brim curve go into the spec sheet, not left to the sample room.",
    rows: [
      { weight: "240–280 gsm", fabric: "Cotton twill, 6-panel structured", best: "Retail caps that must keep their shape" },
      { weight: "300–340 gsm", fabric: "Heavy brushed cotton twill", best: "Premium fronts with 3D puff embroidery" },
      { weight: "180–220 gsm", fabric: "Lightweight cotton, 5-panel", best: "Camp caps, summer and promo drops" },
      { weight: "280–320 gsm", fabric: "Pigment-dyed canvas, unstructured", best: "Washed, worn-in dad caps" },
      { weight: "Acrylic / wool blend", fabric: "Rib knit, single or double cuff", best: "Beanies and winter headwear" },
    ],
    link: { href: "/fabrics", label: "See the fabrics we stock" },
  },
  finishing: {
    title: "Cap Decoration and Finishing",
    items: [
      { name: "3D puff embroidery", body: "Raised foam-underlay embroidery for front panels, up to 12 threads. It adds height, so the panel is graded for it." },
      { name: "Flat embroidery", body: "Flat-stitch marks for side panels, back arches and cuffs, where puff would distort the shape." },
      { name: "Screen print", body: "Plastisol and water-based print for large all-over graphics, usually on unstructured or 5-panel bodies." },
      { name: "Woven & leather patches", body: "Woven labels and laser-cut leather or suede patches, stitched flat or over a seam." },
      { name: "Metal trims & eyelets", body: "Brass eyelets, metal buckles, custom snaps and interior taping for a retail finish." },
      { name: "Private label", body: "Woven interior labels, size tags, hangtags and polybags matched to the rest of the drop." },
    ],
    link: { href: "/technology", label: "How our decoration lines work" },
  },
  programs: [
    {
      title: "Private label caps on our blocks",
      body: "Take one of our four headwear blocks, change the fabric, colour, brim and trims, and put your embroidery and labels on it. Fastest and cheapest route to a first headwear run, and it still ships as your product.",
      href: "/products?cat=accessories",
      cta: "View headwear blocks",
    },
    {
      title: "OEM & ODM headwear from your tech pack",
      body: "You send a tech pack, a sketch or a cap you want matched. We handle the pattern, the crown and brim spec, sampling rounds and bulk, then decorate in-house. Best when the shape is yours.",
      href: "/solutions",
      cta: "See cut & sew",
    },
  ],
  logisticsTitle: "MOQ, Sampling and Lead Time",
  logistics: [
    {
      label: "Minimum order",
      value: "100 pieces per style and colour, with mixed sizes inside that 100 and adult and kids sizes in the same run.",
    },
    {
      label: "Sampling",
      value: "A pre-production sample in the target fabric and decoration, then a second round only if the crown or brim needs correction. Bulk starts after written approval.",
    },
    {
      label: "Bulk lead time",
      value: "21–30 days after sample approval, depending on embroidery coverage and how many trims are custom-made.",
    },
    {
      label: "Fabric & colour",
      value: "Cotton twill, brushed cotton, canvas, polyester and acrylic, in stock colours or dyed to a Pantone reference.",
    },
    {
      label: "Labels & packing",
      value: "Woven interior labels, size tags, hangtags and polybags, handled in-house and matched to the rest of the order.",
      link: { href: "/labels-tags-packaging", label: "Custom labels and packaging" },
    },
    {
      label: "Shipping",
      value: "FOB Guangzhou, or to a forwarder you nominate. We prepare the export documents; duties and destination charges sit with you.",
      link: { href: "/global-shipping", label: "Apparel shipping from China" },
    },
  ],
  productsTitle: "Headwear We Already Produce",
  productsNote: "The four blocks currently in production. Each one can change fabric, crown height, brim shape, closure and decoration — they are a starting point, not a fixed menu.",
  productsLink: { href: "/products?cat=accessories", label: "See all headwear styles" },
  /* Real factory shots replace the catalogue covers on three of the four blocks
     (the beanie keeps its catalogue photo — no new knit sample on hand). */
  productCovers: {
    "custom-baseball-cap-manufacturer": "/images/caps/cap-baseball-palm-house-front.webp",
    "custom-snapback-manufacturer": "/images/caps/cap-snapback-flat-brim-front.webp",
    "custom-bucket-hat-manufacturer": "/images/caps/cap-bucket-hat-front.webp",
  },
  gallery: {
    title: "Cap Construction & Decoration, Up Close",
    note: "Shots from the line: crown and panel construction, the interior sweatband and label, snap and strapback closures, and the embroidery and patch work we run on front panels and side panels. The decoration method follows the panel, not the artwork.",
    shots: [
      { src: "/images/caps/cap-detail-3d-embroidery-front.webp", alt: "3D puff embroidery on the front panel of a black six-panel cap", caption: "3D puff embroidery on a front panel" },
      { src: "/images/caps/cap-detail-side-panel.webp", alt: "Perforated side panel on a custom cap, made for ventilation", caption: "Perforated side panel" },
      { src: "/images/caps/cap-detail-snap-closure-back.webp", alt: "Plastic snapback closure on the back of a custom cap", caption: "Snapback closure" },
      { src: "/images/caps/cap-detail-inside-sweatband.webp", alt: "Interior sweatband and taping of a custom cap", caption: "Sweatband and interior taping" },
      { src: "/images/caps/cap-detail-interior-label.webp", alt: "Woven interior label and size tag inside a custom cap", caption: "Woven label and size tag" },
      { src: "/images/caps/cap-detail-trucker-leather-patch.webp", alt: "Trucker cap with a woven leather-look patch and mesh back", caption: "Trucker mesh and patch" },
      { src: "/images/caps/cap-detail-rhinestone-embroidery.webp", alt: "Rhinestone and flat embroidery decoration on a black cap", caption: "Rhinestone and flat embroidery" },
      { src: "/images/caps/beanie-applique-patch-cuff.webp", alt: "Chain-stitched appliqué letters and a round woven patch on a rib-knit cuff", caption: "Appliqué patch and woven label" },
    ],
  },
  /* Beanie cuff treatments — the knit line is decorated after the cuff is
     finished, so the method is a construction choice, not just artwork. */
  craftStrip: {
    title: "Beanie Decoration — Patch, Embroidery and Rhinestone",
    note: "Beanies are decorated once the cuff is knitted and folded, so the treatment has to work with the rib rather than across it. Three cuff treatments from the line, on the same rib-knit block in different colourways.",
    /* Sits directly under the four headwear blocks: the beanie card is the
       weakest photo of the four, so the cuff work carries the beanie story. */
    placement: "afterProducts",
    items: [
      {
        src: "/images/caps/beanie-applique-patch-cuff.webp",
        alt: "Five rib-knit beanies with chain-stitched appliqué letters on the crown and round woven patches on the cuff",
        label: "Appliqué patches",
        body: "Chain-stitched twill letters on the crown with a round woven patch on the cuff. The heaviest of the three treatments, and the one that covers the most stitch area on a knit.",
      },
      {
        src: "/images/caps/beanie-flat-embroidery-cuff.webp",
        alt: "Four rib-knit beanies with single-colour flat embroidery on the cuff: a letter, a star, a smiley and a mountain line",
        label: "Flat embroidery",
        body: "Single-colour marks stitched straight onto the cuff fold — a letter, a star, a smiley or a mountain line. A low stitch count keeps the rib from pulling in after washing.",
      },
      {
        src: "/images/caps/beanie-rhinestone-cuff.webp",
        alt: "Four rib-knit beanies with rhinestone and hot-fix crystal decoration on the cuff in floral, constellation and paisley motifs",
        label: "Rhinestone & crystal",
        body: "Hot-fix crystals set on the cuff in floral, constellation or paisley motifs. Metallic under light, so it holds up best on black, navy and deep green grounds.",
      },
    ],
  },
  faqHeading: "Custom Cap Manufacturing FAQ",
  faqs: [
    {
      q: "What is the minimum order for custom caps?",
      a: "100 pieces per style and colour, mixed sizes allowed inside that 100. Adult and kids sizes can run together, so a first order does not need a full size curve.",
    },
    {
      q: "How much does a custom cap cost?",
      a: "Price follows the block, the fabric and the stitch count, not the cap type. A 6-panel cotton twill cap with a one-colour front mark sits at the bottom of the range; a brushed twill snapback with 3D puff across the front, a woven side patch and metal eyelets sits at the top. Send the artwork and we quote a real spec.",
    },
    {
      q: "Can you match a cap sample I already have?",
      a: "Yes. Post the cap or send photos with measurements: crown height, brim length and curve, panel count, closure and sweatband width. We match shape first, then fabric hand feel, then decoration.",
    },
    {
      q: "Which decoration is best for caps?",
      a: "3D puff for front panels that must read from a distance, flat embroidery for side and back marks, screen print for large all-over graphics, woven or leather patches where the design needs a hard edge. The method follows the panel, not the artwork.",
    },
    {
      q: "How long does a cap order take?",
      a: "21–30 days after sample approval on most embroidered orders. Custom metal trims, dyed-to-match fabric and high stitch counts add days, quoted per style rather than assumed.",
    },
    {
      q: "Do you make caps to match a t-shirt or hoodie order?",
      a: "Yes — most headwear orders come from here. Threads, woven labels, hangtags and polybags are specified with the garments, so the cap looks like part of the same drop.",
    },
    {
      q: "Can caps be made in kids sizes?",
      a: "Yes. Kids sizes are graded on the same block and the closure is adjusted for the smaller circumference, not simply scaled down.",
    },
    {
      q: "Do you ship custom caps to the US and Europe?",
      a: "FOB Guangzhou or to a forwarder you nominate. We prepare the export documents; duties and destination charges sit with you.",
    },
  ],
  relatedTitle: "Keep Reading",
  related: [
    { href: "/products/custom-baseball-cap-manufacturer", label: "Custom baseball cap manufacturing" },
    { href: "/products/custom-snapback-manufacturer", label: "Custom snapback manufacturing" },
    { href: "/products/custom-bucket-hat-manufacturer", label: "Custom bucket hat manufacturing" },
    { href: "/products/custom-beanie-manufacturer", label: "Custom beanie manufacturing" },
    { href: "/products/custom-african-print-hat-manufacturer", label: "Custom African print hat manufacturing" },
    { href: "/t-shirt-manufacturer", label: "T-shirt manufacturer in China" },
    { href: "/custom-streetwear-manufacturer", label: "Custom streetwear manufacturer" },
  ],
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: landingAlternates(PAGE_PATH, PAGE_PATH),
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PAGE_PATH}` },
};

export default async function CustomCapsManufacturerPage() {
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
        { "@type": "ListItem", position: 2, name: "Custom Caps Manufacturer", item: `${SITE_URL}${PAGE_PATH}` },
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
