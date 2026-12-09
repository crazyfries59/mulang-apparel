import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { SITE_URL } from "@/lib/site";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { landingUi } from "@/lib/i18n/ui/landing";

export const revalidate = 600;

const PAGE_PATH = "/custom-pants-manufacturer";
const TITLE = "Sweathosen Hersteller | 240–450 g/m² Fleece & Terry ab 50 Stück";
const DESCRIPTION =
  "Sweathosen, Jogger und Shorts nach Maß ab 50 Stück: 240–450 g/m² Fleece und French Terry, Säurewäsche, Snow-Wash, Vintage-Färbung, Straight Leg und Wide Leg. FOB Guangzhou.";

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
  eyebrow: "Sweathosen nach Maß · 240–450 g/m² · Rohware",
  h1: "Sweathosen- und Hosenhersteller",
  lead: "63 Modelle, von der 240 g/m² Sommershorts bis zum 450 g/m² gebürsteten Terry im Straight Leg. Fleece, French Terry, Jogger, Wide-Leg-Hosen und Shorts — genäht nach Ihrer Passform, gewaschen und ausgerüstet im eigenen Haus, ab 50 Stück pro Modell. Bei Sweathosen entscheidet das Gewicht über die ganze Silhouette: unter 320 g/m² fallen sie und legen sich an, bei 350–380 g/m² halten sie ein sauberes Straight Leg, und ab 420 g/m² stehen sie vom Körper weg und werden zum Statement.",
  ctas: [
    { href: "/de/contact", label: "Angebot anfragen" },
    { href: "/de/products?sub=sweatpants", label: "Alle 63 Modelle ansehen" },
  ],
  specs: [
    { label: "Modelle in der Linie", value: "63" },
    { label: "Terry & Fleece", value: "240–450 g/m²" },
    { label: "Mindestmenge", value: "ab 50 Stück" },
    { label: "Produktionszeit", value: "14–21 Tage" },
  ],
  intro: {
    title: "Was entscheidet, ob eine Sweathose teuer wirkt",
    paragraphs: [
      "Drei Dinge, in dieser Reihenfolge: das Gewicht des Stoffs, die Form des Beins und was nach zehn Wäschen mit dem Bund passiert. Druck und Stickerei sitzen darüber und können keines davon retten.",
      "Unsere Linie läuft von 240 bis 450 g/m². Das Band, das Einkäufer am häufigsten bestellen, liegt bei 350–380 g/m² — schwer genug, damit ein Straight Leg hängt, ohne zusammenzufallen, leicht genug für drinnen. Ab 400 g/m² beginnt der Stoff, seine eigene Form zu halten, und darauf sind die Wide-Leg- und Boxy-Silhouetten gebaut.",
      "Am Bund scheitern billige Sweathosen. Ein Rippbund mit echtem Gummikern und Baumwollkordel hält die Spannung; ein umgeschlagener Bund mit dünnem Gummi wird lasch und dreht sich innerhalb einer Saison. Wir bauen standardmäßig die Rippvariante und legen das Gummi nach Breite aus, nicht nach Preis.",
    ],
  },
  groups: [
    {
      title: "Sweathosen 350 g/m² Fleece",
      body: "Straight Leg, Oversized und Jogger in 350 g/m² gebürstetem Fleece — das Gewicht, auf das sich die meisten Private-Label-Programme einigen.",
      href: "/de/products?sub=sweatpants",
    },
    {
      title: "Jogger 400 g/m² French Terry",
      body: "Links/Links-Terry bei 400 g/m², ungebürstet und damit kühler, mit verjüngtem Bein und Rippbündchen.",
      href: "/de/products?sub=sweatpants",
    },
    {
      title: "Schwerer Terry 420–450 g/m²",
      body: "Das obere Ende der Linie. Dichter, gebürsteter Terry, der eine Wide-Leg-Form und eine scharfe Falte aus der Wäsche hält.",
      href: "/de/products?sub=sweatpants",
    },
    {
      title: "Säurewäsche, Snow-Wash, Vintage-Färbung",
      body: "Nach dem Nähen aufgebracht, damit Nähte, Säume und Bund die Farbe ungleichmäßig aufnehmen — das ist der Effekt, kein Fehler.",
      href: "/de/products?sub=sweatpants",
    },
    {
      title: "Wide Leg & Straight Leg",
      body: "Höherer Leib, weitere Beinöffnung, längere Innenbeinlänge. Aus denselben Terry- und Fleecegewichten wie die Jogger.",
      href: "/de/products?sub=sweatpants",
    },
    {
      title: "Shorts",
      body: "32 Modelle von 240 g/m² Quick-Dry-Mesh bis 450 g/m² Terry — 5-Inch, 7-Inch und lange Schnitte, mit und ohne Futter.",
      href: "/de/products?sub=shorts",
    },
  ],
  weight: {
    title: "Gewicht und Griff",
    note: "Schicken Sie uns eine Referenzhose, dann gleichen wir Stoffgewicht und Griff ab, bevor wir kalkulieren. Zwei Sweathosen mit gleichem Flächengewicht können sich völlig unterschiedlich anfühlen — je nachdem, ob die Innenseite gebürstet ist, wie dicht die Masche liegt und ob das Stück nach dem Nähen gewaschen wurde.",
    rows: [
      { weight: "240–290 g/m²", fabric: "Leichter Terry, Waffel, Quick-Dry-Mesh", best: "Sommer-Shorts, warme Märkte, Travel- und Resort-Linien" },
      { weight: "290–350 g/m²", fabric: "Mittelschwerer French Terry, leichtes Fleece", best: "Kern-Jogger und Straight-Leg-Sweathosen für den Handel" },
      { weight: "350–400 g/m²", fabric: "Gebürstetes Fleece, schwerer French Terry", best: "Das Band, das die meisten Private-Label-Linien bestellen — hält ein sauberes Bein" },
      { weight: "420–450 g/m²", fabric: "Dichter, gebürsteter Baumwoll-Terry", best: "Wide Leg, boxy Schnitte, Statement-Stücke; steht vom Körper weg" },
    ],
    link: { href: "/fabrics", label: "Terry und Fleece ansehen, die wir führen" },
  },
  finishing: {
    title: "Wäsche, Färbung und Veredelung",
    items: [
      { name: "Säurewäsche", body: "Bimsstein und chemische Wäsche für einen eingetragenen Griff mit starkem Kontrast an den Nähten." },
      { name: "Snow-Wash", body: "Fleckige, wolkige Auswaschung über das Bein — weicher als Säurewäsche, gleichmäßiger als Sprühfärbung." },
      { name: "Vintage- und Garment-Dye", body: "Stückgefärbt nach dem Nähen, damit Bund, Kordel und Rumpf leicht unterschiedliche Töne annehmen." },
      { name: "Sprühfärbung", body: "Von Hand gesprühte Verläufe, damit kein Paar exakt dem anderen gleicht." },
      { name: "Stickerei & Applikation", body: "Oberschenkel, Hüfte und Bündchen, bis 12 Fäden, dazu Chenille- und Filzpatches." },
      { name: "Siebdruck", body: "Plastisol, wasserbasiert und Discharge, bis 8 Farben, vorne am Oberschenkel und hinten am Bein." },
    ],
    link: { href: "/technology", label: "Wie unsere Wasch- und Drucklinien arbeiten" },
  },
  programs: [
    {
      title: "Custom-Sweathosen-Programm",
      body: "Sie liefern ein Tech-Pack, eine Referenzhose oder ein Lagermodell zur Änderung. Schnittkonstruktion, Gradierung, Passformkorrektur, Stoffbeschaffung, Wäsche, Veredelung und Serie liegen bei uns. Sinnvoll, wenn Leibhöhe, Beinöffnung und Bund Ihre sind.",
      href: "/solutions",
      cta: "Cut & Sew ansehen",
    },
    {
      title: "Rohware & Großhandel",
      body: "Unveredelte Sweathosen und Shorts in Serie, eine Stoffpartie über den ganzen Auftrag, damit die Farbe zwischen den Größen gleich bleibt. Größen und Farben mischbar. Sinnvoll, wenn Ihr Drucker Rohware braucht oder Sie einen Markt testen.",
      href: "/de/products?sub=sweatpants",
      cta: "Rohware ansehen",
    },
  ],
  logisticsTitle: "Mindestmenge, Muster und Laufzeit",
  logistics: [
    { label: "Mindestmenge", value: "50 Stück pro Modell und Farbe, Größen innerhalb der 50 mischbar." },
    { label: "Größen", value: "XS bis 2XL bei den meisten Modellen, bis 4XL auf Anfrage. Innenbeinlänge und Beinöffnung lassen sich getrennt vom Bund gradieren." },
    { label: "Muster", value: "Muster nach Ihrem Tech-Pack oder nach einem Lagermodell, schriftlich freigegeben, bevor die Serie startet. Muster mit Wäsche und Färbung dauern länger als glatte — den Termin bestätigen wir vorab." },
    { label: "Produktionszeit", value: "14–21 Tage für glatte Sweathosen nach Musterfreigabe. Säurewäsche, Snow-Wash und Garment-Dye kommen obendrauf; das Datum bestätigen wir, bevor Sie beauftragen." },
    {
      label: "Besätze",
      value: "Kordeln, Kordelenden, Gummi, gewebte Etiketten und Hangtags im Haus.",
      link: { href: "/labels-tags-packaging", label: "Etiketten, Hangtags und Verpackung für Sweathosen" },
    },
    {
      label: "Versand",
      value: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Exportdokumente bereiten wir vor.",
      link: { href: "/global-shipping", label: "Versandoptionen für Sweathosen-Muster und Serie" },
    },
  ],
  productsTitle: "Mit diesen Modellen starten",
  productsNote: "Neun der 63 Hosen in Produktion, von 350 bis 450 g/m². Bei jeder lassen sich Stoff, Gewicht, Leibhöhe, Beinöffnung, Bund und Veredelung ändern.",
  productsLink: { href: "/de/products?sub=sweatpants", label: "Alle 63 Hosen-Modelle ansehen" },
  faqHeading: "Häufige Fragen zu Sweathosen",
  faqs: [
    {
      q: "Fertigen Sie Sweathosen mit 400 g/m²?",
      a: "Ja. 400 g/m² French-Terry-Jogger und 400 g/m² Polar-Fleece-Jogger laufen als Lagermodelle, und 400 g/m² liegt im Band von 350–450 g/m², das wir regelmäßig produzieren.",
    },
    {
      q: "Was ist die schwerste Sweathose, die Sie fertigen?",
      a: "450 g/m² gebürsteter Baumwoll-Terry im Straight-Leg- und Wide-Leg-Schnitt. Die Lagerlinie läuft 240–450 g/m², und das Band, das die meisten Marken bestellen, liegt bei 350–380 g/m².",
    },
    {
      q: "Was ist der Unterschied zwischen Fleece und French Terry?",
      a: "Bei Fleece ist die Innenseite für Wärme und weicheren Griff gebürstet; French Terry behält die Links/Links-Struktur, bleibt dadurch kühler, fällt fließender und nimmt Garment-Dye gleichmäßiger auf. Außen gleich, innen anders.",
    },
    {
      q: "Ab welcher Menge fertigen Sie Sweathosen?",
      a: "50 Stück pro Modell und Farbe, Größen innerhalb der 50 mischbar. Für Shorts gilt dieselbe Regel.",
    },
    {
      q: "Können Sie Leibhöhe und Beinöffnung einer Hose übernehmen, die ich schon verkaufe?",
      a: "Ja — schicken Sie die Hose oder ein vermessenes Spezifikationsblatt. Wir gradieren Leibhöhe, Innenbeinlänge und Beinöffnung getrennt, damit ein weites Bein nicht einfach nur einen größeren Bund bedeutet.",
    },
    {
      q: "Wie entsteht der ausgewaschene Look an Sweathosen?",
      a: "Säurewäsche, Snow-Wash, Sprühfärbung oder Garment-Dye, nach dem Nähen aufgebracht. Weil Bund, Kordel und Nähte die Farbe unterschiedlich aufnehmen, fällt jedes Paar etwas ungleichmäßig aus — das ist der Effekt, kein Fehler.",
    },
    {
      q: "Verkaufen Sie auch Rohware ohne Logo?",
      a: "Ja. Rohware ist ein eigenes Programm neben der Auftragsfertigung, mit denselben Stoffen und denselben Gewichten von 240 bis 450 g/m².",
    },
    {
      q: "Wie lange dauert die Produktion von Sweathosen?",
      a: "14–21 Tage nach Musterfreigabe für glatte Modelle. Wäsche und Färbung kommen obendrauf; den Termin bestätigen wir, bevor Sie beauftragen.",
    },
  ],
  relatedTitle: "Weiterlesen",
  related: [
    { href: "/de/custom-hoodie-manufacturer", label: "Hoodie-Hersteller" },
    { href: "/de/t-shirt-manufacturer", label: "T-Shirt-Hersteller" },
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

export default async function GermanPantsManufacturerPage() {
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
        { "@type": "ListItem", position: 2, name: "Sweathosen Hersteller", item: `${SITE_URL}/de${PAGE_PATH}` },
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
