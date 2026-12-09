import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { SITE_URL } from "@/lib/site";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { landingUi } from "@/lib/i18n/ui/landing";

export const revalidate = 600;

const PAGE_PATH = "/custom-hoodie-manufacturer";
const TITLE = "Hoodie Hersteller | Auftragsfertigung 300–500 g/m² ab 50 Stück";
const DESCRIPTION =
  "Hoodies nach Maß ab 50 Stück: 300–500 g/m² Fleece und French Terry, Sprühfärbung, Säurewäsche, Puffdruck, Stickerei. Rohware und Private Label, FOB Guangzhou.";

const FEATURED = [
  "2239-drop-shoulder-blank-sherpa-fleece-hoodie-unisex-300gsm",
  "custom-unisex-drop-shoulder-hoodies",
  "2522-fleece-360gsm-spray-dye-distressed-wash-hoodie",
  "23819-fleece-360gsm-spray-dye-distressed-wash-hoodie",
  "wm-460g-heavy-100cotton-terry-oversized-hoodie",
  "26330-heavy-500gsm-polar-fleece-boxy-fit-hoodie",
];

const config: LandingConfig = {
  eyebrow: "Hoodies nach Maß · Heavyweight · Rohware",
  h1: "Hoodie-Hersteller für Auftragsfertigung",
  lead: "73 Hoodie-Modelle, vom 300 g/m² leichten Terry bis zum 500 g/m² Polar-Fleece im boxy Schnitt. Fleece, French Terry, Sweatshirts und Zip-Hoodies — genäht nach Ihrer Passform, gewaschen und bedruckt im eigenen Haus, ab 50 Stück pro Modell. Was einen Hoodie teuer wirken lässt, passiert überwiegend nach dem Nähen: die Wäsche, die Kordel, das Ripp am Bündchen, das Gewicht des Fleece. Genau dieser Teil liegt bei uns.",
  ctas: [
    { href: "/de/contact", label: "Angebot anfragen" },
    { href: "/de/products?sub=pullover-hoodie", label: "Alle 73 Modelle ansehen" },
  ],
  specs: [
    { label: "Modelle in der Linie", value: "73" },
    { label: "Fleece-Gewicht", value: "300–500 g/m²" },
    { label: "Mindestmenge", value: "ab 50 Stück" },
    { label: "Produktionszeit", value: "21–30 Tage" },
  ],
  intro: {
    title: "Was ein Hoodie-Hersteller für Sie leisten muss",
    paragraphs: [
      "Ein Hoodie entscheidet sich an zwei Zahlen: dem Gewicht des Fleece und der Tiefe der Kapuze. Alles andere — Druck, Patch, Kordel, Etikett — sitzt auf dieser Basis. Ist die Basis falsch, rettet keine Veredelung sie.",
      "Unsere Lagerlinie läuft von 300 bis 500 g/m², und das Band um 350–400 g/m² ist das, was die meisten Private-Label-Programme bestellen: schwer genug für einen boxy Fall, leicht genug für den Herbst. Unter 320 g/m² fällt der Stoff und lässt sich schichten, über 450 g/m² steht er vom Körper weg und wird zum Statement.",
      "Fleece, French Terry, Sweatshirts und Zip-Hoodies laufen bei uns auf derselben Fläche, damit eine Kapsel eine Stoffpartie teilen kann und die Farbe über alle Silhouetten gleich bleibt.",
    ],
  },
  groups: [
    {
      title: "Fleece-Hoodies",
      body: "300–500 g/m², innen gebürstet, 39 Modelle. Von leichtem Sommer-Fleece bis zum schweren 500-g/m²-Polar.",
      href: "/de/products?sub=pullover-hoodie",
    },
    {
      title: "Sweatshirts ohne Kapuze",
      body: "Dieselben Stoffe ohne Kapuze, 19 Modelle — das Stück, das eine Kapsel trägt.",
      href: "/de/products?sub=crewneck-sweatshirt",
    },
    {
      title: "Zip-Hoodies",
      body: "Durchgehender und halber Reißverschluss, 15 Modelle, Metall- und Nylon-Zipper.",
      href: "/de/products?sub=zip-up-hoodie",
    },
    {
      title: "French-Terry-Hoodies",
      body: "Links/Links-Maschenware statt gebürstet, kühler zu tragen und besser für Garment-Dye geeignet.",
      href: "/de/products?sub=pullover-hoodie",
    },
    {
      title: "Gewaschen & sprühgefärbt",
      body: "Sprühfärbung, Säurewäsche und Distressed-Wash nach dem Nähen aufgebracht, damit kein Stück exakt dem anderen gleicht.",
      href: "/de/products?fit=oversized",
    },
    {
      title: "Rohware für Druckereien",
      body: "Unveredelt, Größen und Farben in einem Auftrag mischbar, für Drucker und Veredler, die schnell Ware brauchen.",
      href: "/de/products?sub=pullover-hoodie",
    },
  ],
  weight: {
    title: "Gewicht und Griff",
    note: "Schicken Sie uns einen Referenz-Hoodie, dann gleichen wir Fleecegewicht und Griff ab, bevor wir kalkulieren. Das Gewicht allein entscheidet nicht über den Griff — Bürstung, Garn und Wäsche verändern ihn.",
    rows: [
      { weight: "300–320 g/m²", fabric: "Leichtes Fleece, French Terry", best: "Frühjahr und Herbst, warme Märkte, Lagenlook" },
      { weight: "350–400 g/m²", fabric: "Mittelschweres, gebürstetes Fleece", best: "Kern-Streetwear und die meisten Private-Label-Linien" },
      { weight: "420–450 g/m²", fabric: "Schweres Fleece, dichter Griff", best: "Premium-Heavyweight-Programme" },
      { weight: "460–500 g/m²", fabric: "Polar-Fleece, Baumwoll-Terry 100 %", best: "Ultra-Heavyweight, boxy Schnitt, Statement-Stücke" },
    ],
    link: { href: "/fabrics", label: "Fleece und Terry ansehen, die wir führen" },
  },
  finishing: {
    title: "Wäsche, Färbung und Druck",
    items: [
      { name: "Sprühfärbung", body: "Farbe wird nach dem Nähen von Hand aufgesprüht, damit kein Stück exakt dem anderen gleicht." },
      { name: "Säurewäsche & Distressed-Wash", body: "Oberflächenabrieb plus Wäsche für einen getragenen Griff und ausgewaschene Nähte." },
      { name: "Sun-Fade & Dip-Dye", body: "Verläufe über Rumpf und Ärmel." },
      { name: "Puffdruck", body: "Erhabenes, weiches Relief auf Grafiken — die Haptik, die Streetwear-Einkäufer suchen." },
      { name: "Stickerei & Chenille-Patches", body: "Brust, Ärmel und Rücken, bis 12 Fäden." },
      { name: "Siebdruck", body: "Plastisol, wasserbasiert und Discharge, bis 8 Farben." },
    ],
    link: { href: "/technology", label: "Wie unsere Wasch- und Drucklinien arbeiten" },
  },
  programs: [
    {
      title: "Custom-Hoodie-Programm",
      body: "Sie liefern ein Tech-Pack, einen Referenz-Hoodie oder ein Lagermodell zur Änderung. Schnittkonstruktion, Gradierung, Passformkorrektur, Stoffbeschaffung, Wäsche, Druck und Serie liegen bei uns. Sinnvoll, wenn Passform und Ausrüstung Ihre sind.",
      href: "/solutions",
      cta: "Cut & Sew ansehen",
    },
    {
      title: "Rohware & Großhandel",
      body: "Unveredelte Hoodies in Serie, eine Stoffpartie über den ganzen Auftrag, damit die Farbe zwischen den Größen gleich bleibt. Größen und Farben mischbar. Sinnvoll, wenn Ihr Drucker Rohware braucht oder Sie einen Markt testen.",
      href: "/de/products?sub=pullover-hoodie",
      cta: "Rohware ansehen",
    },
  ],
  logisticsTitle: "Mindestmenge, Muster und Laufzeit",
  logistics: [
    { label: "Mindestmenge", value: "50 Stück pro Modell und Farbe, Größen innerhalb der 50 mischbar." },
    { label: "Größen", value: "XS bis 2XL bei den meisten Modellen, bis 4XL auf Anfrage." },
    { label: "Muster", value: "Muster nach Ihrem Tech-Pack oder nach einem Lagermodell, schriftlich freigegeben, bevor die Serie startet." },
    { label: "Produktionszeit", value: "21–30 Tage nach Musterfreigabe. Wäsche und Färbung kommen obendrauf; den Termin bestätigen wir, bevor Sie beauftragen." },
    {
      label: "Besätze",
      value: "Kordeln, Ösen, Reißverschlüsse, gewebte Etiketten und Hangtags im Haus.",
      link: { href: "/labels-tags-packaging", label: "Etiketten, Hangtags und Verpackung für Hoodies" },
    },
    {
      label: "Versand",
      value: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Exportdokumente bereiten wir vor.",
      link: { href: "/global-shipping", label: "Versandoptionen für Hoodie-Muster und Serie" },
    },
  ],
  productsTitle: "Mit diesen Modellen starten",
  productsNote: "Sechs der 73 Hoodies in Produktion, von 300 bis 500 g/m². Bei jedem lassen sich Stoff, Gewicht, Kapuzenkonstruktion, Tasche und Veredelung ändern.",
  productsLink: { href: "/de/products?sub=pullover-hoodie", label: "Alle 73 Hoodie-Modelle ansehen" },
  faqHeading: "Häufige Fragen zu Hoodies",
  faqs: [
    {
      q: "Ab welcher Menge fertigen Sie Hoodies?",
      a: "50 Stück pro Modell und Farbe, Größen innerhalb der 50 mischbar.",
    },
    {
      q: "Was ist der schwerste Hoodie, den Sie fertigen?",
      a: "500 g/m² Polar-Fleece im boxy Schnitt. Die Lagerlinie läuft 300–500 g/m², und das Band um 350–400 g/m² bestellen die meisten Marken.",
    },
    {
      q: "Fertigen Sie nach meinem Tech-Pack?",
      a: "Ja — Tech-Pack, Referenzmuster oder ein Lagermodell, das geändert werden soll. Schnittkonstruktion, Gradierung und Passformkorrektur gehören zum Ablauf.",
    },
    {
      q: "Verkaufen Sie auch Rohware ohne Logo?",
      a: "Ja. Rohware ist ein eigenes Programm neben der Auftragsfertigung, mit denselben Stoffen und denselben Gewichten von 300 bis 500 g/m².",
    },
    {
      q: "Wie entsteht der ausgewaschene Look?",
      a: "Garment-Dye, Sprühfärbung, Säurewäsche und Distressed-Wash, nach dem Nähen aufgebracht. Deshalb nehmen Nähte und Säume die Farbe ungleichmäßig auf und jedes Stück fällt etwas anders aus.",
    },
    {
      q: "Wie lange dauert die Hoodie-Produktion?",
      a: "21–30 Tage nach Musterfreigabe. Wäsche und Färbung kommen obendrauf; den Termin bestätigen wir, bevor Sie beauftragen.",
    },
    {
      q: "Können Sie eine Farbe nach Foto treffen?",
      a: "Wir kommen nah heran und sagen Ihnen auch, wann ein Foto nicht reicht. Für einen exakten Treffer schicken Sie eine Pantone-Referenz oder ein Stoffmuster.",
    },
    {
      q: "Versenden Sie außerhalb Chinas?",
      a: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Die Exportdokumente bereiten wir vor.",
    },
  ],
  relatedTitle: "Weiterlesen",
  related: [
    { href: "/de/t-shirt-manufacturer", label: "T-Shirt-Hersteller" },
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

export default async function GermanHoodieManufacturerPage() {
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
        { "@type": "ListItem", position: 2, name: "Hoodie Hersteller", item: `${SITE_URL}/de${PAGE_PATH}` },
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
