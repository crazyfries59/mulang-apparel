import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { SITE_URL } from "@/lib/site";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { landingUi } from "@/lib/i18n/ui/landing";

export const revalidate = 600;

/* Path segments stay English under the prefix, so the German page lives at the
   same path as the English one and the hreflang pair resolves without a map. */
const PAGE_PATH = "/t-shirt-manufacturer";
const TITLE = "T-Shirt Hersteller in China | Auftragsfertigung ab 50 Stück";
const DESCRIPTION =
  "T-Shirt-Auftragsfertigung für Modelabels: 145 bis 425 g/m², Oversized, Vintage-Wash, Stickerei und Siebdruck. Mindestmenge ab 50 Stück, FOB Guangzhou.";

/** Real styles resolved by slug at request time, so a rename cannot break the page. */
const FEATURED = [
  "8039s25-golden-pima-cotton-145gsm-oversized-t-shirt",
  "2503-hand-dyed-linen-cotton-cooling-oversized-t-shirt",
  "339-heavy-425-gsm-16s-100-cotton-oversized-t-shirt",
  "s1722-extra-thick-drop-shoulder-oversize-t-shirt-425gsm",
  "w0186-heavy-weight-cotton-425gsm-long-sleeve-t-shirt",
  "s920-quick-dry-100-polyester-side-slit-polo-shirt",
];

const config: LandingConfig = {
  eyebrow: "Cut & Sew · Private Label · Rohware",
  h1: "T-Shirt-Hersteller in China",
  lead: "Wir fertigen T-Shirts für Marken, bei denen das Stück teuer wirken muss. Das heißt: von 145 g/m² gekämmter Baumwolle bis 425 g/m² Heavyweight im Oversized-Schnitt, in eigener Hand gefärbt und gewaschen, genäht nach Ihrer Passform und nicht nach unserer. 145 Modelle laufen aktuell in der Linie — schicken Sie ein Tech-Pack, oder starten Sie mit einem dieser Modelle und ändern Stoff, Schnitt und Ausrüstung.",
  ctas: [
    { href: "/de/contact", label: "Angebot anfragen" },
    { href: "/de/products?sub=short-sleeve", label: "Alle 145 Modelle ansehen" },
  ],
  specs: [
    { label: "Modelle in der Linie", value: "145" },
    { label: "Stoffgewicht", value: "145–425 g/m²" },
    { label: "Mindestmenge", value: "ab 50 Stück" },
    { label: "Produktionszeit", value: "21–30 Tage" },
  ],
  intro: {
    title: "Was ein T-Shirt-Hersteller für Sie leisten muss",
    paragraphs: [
      "Die meisten Fabriken nähen, was Sie ihnen schicken. Entscheidend ist aber, was davor passiert: welche Baumwolle, welches Gewicht, welche Schulternaht — und ob der Druck zwanzig Wäschen übersteht, ohne zu reißen. Diese Entscheidungen sind im Musterstadium billig und in der Serie teuer.",
      "Deshalb arbeiten wir vom Stoff und vom Schnitt nach vorn, erst danach kommt die Veredelung. Liegt ein Tech-Pack vor, arbeiten wir daraus und melden zurück, was in der Produktion nicht hält. Liegt nur ein Referenzstück vor, gleichen wir den Griff ab, bevor wir ein Gewicht anbieten — ein 240-g/m²-Shirt aus einer Weberei ist nicht dasselbe Stück wie 240 g/m² aus einer anderen.",
      "Alles auf dieser Seite kommt aus unserer eigenen Fertigung, nicht aus einem Händlerkatalog. Gewichte, Mindestmengen und Laufzeiten sind die Werte, mit denen wir tatsächlich arbeiten.",
    ],
  },
  groups: [
    {
      title: "Oversized & boxy",
      body: "Drop-Shoulder, 240–425 g/m², breitere Brust und kürzerer Rumpf. Über das ganze Sortiment 155 Modelle in dieser Passform — die stärkste Gruppe der Linie.",
      href: "/de/products?fit=oversized",
    },
    {
      title: "Basic Fit",
      body: "Der klassische Rundhals: 180–220 g/m² gekämmte Baumwolle, engere Größenstaffelung, sitzt am Körper statt darüber.",
      href: "/de/products?sub=short-sleeve",
    },
    {
      title: "Polos",
      body: "Piqué und Jersey, auch mit Seitenschlitz und angesetztem Kragen, 22 Modelle.",
      href: "/de/products?sub=polo",
    },
    {
      title: "Langarm",
      body: "190–425 g/m², glatt und schwer, für Winterkollektionen und Lagenprogramme, 11 Modelle.",
      href: "/de/products?sub=long-sleeve",
    },
    {
      title: "Achselshirts",
      body: "Ripp und Jersey, 11 Modelle, für Gym- und Sommerkapseln.",
      href: "/de/products?sub=tank-top",
    },
    {
      title: "Vintage-Wash & Garment-Dye",
      body: "Säurewäsche, Sun-Fade, Handfärbung und Sprüheffekte nach dem Nähen — Nähte und Säume nehmen die Farbe ungleichmäßig auf, und genau das ist der Effekt.",
      href: "/de/products?fit=oversized",
    },
  ],
  weight: {
    title: "Stoff und Gewicht — was Sie wählen sollten",
    note: "Unsicher, welches Gewicht sich in Ihrem Markt verkauft? Schicken Sie uns zwei Referenzstücke, dann gleichen wir den Griff ab, bevor Sie sich auf ein Seriengewicht festlegen.",
    rows: [
      { weight: "145–180 g/m²", fabric: "Jersey aus gekämmter Baumwolle, 100 % Baumwolle", best: "Sommer-Retail, Werbeläufe, Unterziehshirts" },
      { weight: "190–220 g/m²", fabric: "Gekämmte Baumwolle, Baumwoll-Poly-Mischungen", best: "Das Kern-Retail-Shirt — hält Druck und Form" },
      { weight: "230–260 g/m²", fabric: "Schwerer Jersey", best: "Premium-Streetwear, boxy Schnitte, blickdicht" },
      { weight: "270–320 g/m²", fabric: "Schwere Baumwolle, gebürstet", best: "Strukturiertes Oversized, hält die Schulterlinie" },
      { weight: "340–425 g/m²", fabric: "Schwere Baumwolle 16s / 20s", best: "Ultra-Heavyweight, Drop-Shoulder, boxy Rumpf" },
    ],
    link: { href: "/fabrics", label: "Stoffe ansehen, die wir führen" },
  },
  finishing: {
    title: "Veredelung und Ausrüstung",
    items: [
      { name: "Siebdruck", body: "Plastisol, wasserbasiert und Discharge, bis 8 Farben pro Platzierung." },
      { name: "DTG", body: "Kleine Auflagen und fotografische Motive, ohne Siebkosten." },
      { name: "Stickerei", body: "Brustlogo, Ärmelmarken, bis 12 Fäden." },
      { name: "Puff- und High-Density-Druck", body: "Erhabene Reliefs für Streetwear-Grafiken." },
      { name: "Garment-Dye, Säurewäsche, Sun-Fade", body: "Nach dem Nähen aufgebracht, damit Besätze und Nähte vintage wirken." },
      { name: "Applikationen & Etiketten", body: "Patches, gewebte Nackenetiketten, Saumfähnchen und Seitennähte." },
    ],
    link: { href: "/technology", label: "Wie unsere Veredelungslinien arbeiten" },
  },
  programs: [
    {
      title: "Custom Cut & Sew",
      body: "Ein T-Shirt nach eigener Passform und Spezifikation ab 100 Stück pro Modell und Farbe. Tech-Pack, Skizze oder Referenzmuster genügen — Schnittkonstruktion, Gradierung, Stoffbeschaffung und Musterbau übernehmen wir.",
      href: "/solutions",
      cta: "Cut & Sew ansehen",
    },
    {
      title: "Logo-Veredelung",
      body: "Ihr Logo auf ein Lager-T-Shirt, ab 50 Stück.",
      href: "/de/contact",
      cta: "Logo-Angebot anfragen",
    },
    {
      title: "Rohware & Großhandel",
      body: "Lager-T-Shirts ab 50 Stück, Modelle, Farben und Größen mischbar.",
      href: "/de/products?sub=short-sleeve",
      cta: "Rohware ansehen",
    },
  ],
  logisticsTitle: "Mindestmenge, Muster und Laufzeit",
  logistics: [
    { label: "Mindestmenge", value: "Rohware und Logo-Veredelung ab 50 Stück. Custom Cut & Sew ab 100 Stück pro Modell und Farbe." },
    { label: "Größen", value: "S bis 4XL je nach Modell. Die Gradierung ist inklusive und wird nicht pro Größe berechnet." },
    { label: "Muster", value: "Lagermuster in der Regel 3 Tage, Logo-Veredelung 5–8 Tage, Cut-&-Sew-Muster 8–15 Tage nach Detailfreigabe. Die Serie startet nach Musterfreigabe." },
    { label: "Produktionszeit", value: "Logo-Veredelung in der Regel 5–8 Tage, Custom Cut & Sew 21–30 Tage je nach Design und Menge. Sonderstoffe und Färbungen bestätigen wir im Angebot." },
    {
      label: "Etiketten & Verpackung",
      value: "Gewebte Etiketten, gedruckte Nackenetiketten, Hangtags, Pflegeetiketten und Polybeutel, alles im Haus.",
      link: { href: "/labels-tags-packaging", label: "Etiketten und Verpackung für T-Shirts" },
    },
    {
      label: "Versand",
      value: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Die Exportdokumente bereiten wir vor; Zölle und Zielkosten liegen bei Ihnen.",
      link: { href: "/global-shipping", label: "Versandoptionen für T-Shirt-Aufträge" },
    },
  ],
  productsTitle: "Mit diesen Modellen starten",
  productsNote: "Sechs der 145 T-Shirts, die aktuell in Produktion sind. Bei jedem lassen sich Stoff, Gewicht, Schnitt, Farbe und Veredelung ändern — sie sind ein Ausgangspunkt, keine feste Karte.",
  productsLink: { href: "/de/products?sub=short-sleeve", label: "Alle 145 T-Shirt-Modelle ansehen" },
  faqHeading: "Häufige Fragen zur T-Shirt-Fertigung",
  faqs: [
    {
      q: "Ab welcher Menge fertigen Sie T-Shirts?",
      a: "Logo-Veredelung auf Lagerware ab 50 Stück. Custom Cut & Sew ab 100 Stück pro Modell und Farbe. Bei Angeboten über mehrere Modelle oder Farbstellungen schicken Sie die Mengen bitte je Position.",
    },
    {
      q: "Fertigen Sie nach meinem Tech-Pack?",
      a: "Ja. Wir arbeiten aus Tech-Packs, Skizzen, Referenzmustern oder einem Fotosatz mit Maßen. Schnittkonstruktion und Gradierung gehören zur Leistung, nicht als Zusatzposition.",
    },
    {
      q: "Liefern Sie auch Rohware ohne Logo?",
      a: "Ja. Sie können Lager-T-Shirts blank kaufen, ein Lagermodell mit Ihrem Logo versehen lassen oder ein neues Shirt über Cut & Sew entwickeln.",
    },
    {
      q: "Was ist das schwerste Gewicht, das Sie fertigen?",
      a: "425 g/m² ist das obere Ende der Lagerlinie — Baumwolle 16s und 20s, Drop-Shoulder, boxy Rumpf. Schwerer ist auf Anfrage möglich, verhält sich dann aber nicht mehr wie ein T-Shirt.",
    },
    {
      q: "Wie lange dauern Muster und Serie?",
      a: "Lagermuster in der Regel 3 Tage. Logo-Veredelung 5–8 Tage Muster und 5–8 Tage Serie. Bei Cut & Sew 8–15 Tage Muster nach Detailfreigabe und 21–30 Tage Produktion je nach Design und Menge. Den Termin bestätigen wir im Angebot.",
    },
    {
      q: "Können Sie einen Pantone-Ton treffen?",
      a: "Ja, beim Siebdruck und beim Garment-Dye. Schicken Sie die Pantone-Referenz mit dem Auftrag, den Treffer bestätigen wir am Muster.",
    },
    {
      q: "Übernehmen Sie Etiketten, Hangtags und Verpackung?",
      a: "Ja — gewebte und gedruckte Nackenetiketten, Hangtags, Pflegeetiketten und Polybeutel. Handelsfertige Verpackung ist möglich, wenn Sie die Anforderung vorab nennen.",
    },
    {
      q: "Versenden Sie in die EU?",
      a: "Wir versenden FOB Guangzhou oder zu einem von Ihnen benannten Spediteur und bereiten die Exportdokumente vor. Einfuhrzoll und Zielkosten liegen bei Ihnen.",
    },
  ],
  relatedTitle: "Weiterlesen",
  related: [
    { href: "/de/custom-hoodie-manufacturer", label: "Hoodie-Hersteller" },
    { href: "/de/custom-pants-manufacturer", label: "Sweathosen-Hersteller" },
    { href: "/de/custom-streetwear-manufacturer", label: "Streetwear-Hersteller" },
    { href: "/de/custom-caps-manufacturer", label: "Caps-Hersteller" },
    { href: "/de/products", label: "Alle 331 Modelle" },
    { href: "/fabrics", label: "Unsere Stoffe" },
  ],
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: landingAlternates(PAGE_PATH, `/de${PAGE_PATH}`),
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "de_DE", url: `${SITE_URL}/de${PAGE_PATH}` },
};

export default async function GermanTShirtManufacturerPage() {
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
        { "@type": "ListItem", position: 1, name: "Startseite", item: `${SITE_URL}/de` },
        { "@type": "ListItem", position: 2, name: "T-Shirt Hersteller", item: `${SITE_URL}/de${PAGE_PATH}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryLanding
        config={config}
        products={products}
        ui={landingUi("de")}
        productHrefBase="/de/products"
      />
    </>
  );
}
