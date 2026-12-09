import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { SITE_URL } from "@/lib/site";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { landingUi } from "@/lib/i18n/ui/landing";

export const revalidate = 600;

const PAGE_PATH = "/custom-streetwear-manufacturer";
const TITLE = "Streetwear-Hersteller | OEM & ODM ab 50 Stück aus China";
const DESCRIPTION =
  "Streetwear-Auftragsfertigung ab 50 Stück: T-Shirts 240–425 g/m², Hoodies 300–500 g/m², Säurewäsche, Puffdruck und Stickerei. OEM & ODM, FOB Guangzhou.";

const FEATURED = [
  "s1708-thick-oversized-fashion-streetwear-t-shirt-305gsm",
  "2310ss-thick-305g-sleeveless-street-loose-vest-for-men",
  "bx8107-acid-wash-320g-ribbing-y2k-fit-vest-for-women",
  "w0175-heavy-weight-oversized-sweatshirt-cotton-terry-440gsm",
  "2531-thick-terry-450gsm-vintage-wash-distressed-hoodie",
  "yq292-streetwear-220gsm-baseball-shorts-set",
];

const config: LandingConfig = {
  eyebrow: "Streetwear OEM · Private Label · Heavyweight",
  h1: "Streetwear-Hersteller für Auftragsfertigung",
  lead: "Ein Streetwear-Hersteller näht nicht nur: Drop-Shoulder, Fleecegewicht, Wäsche und Druck entscheiden, ob ein Stück nach Streetwear aussieht oder nach Rohware mit Logo. Wir sind eine Streetwear-Fabrik in Guangzhou mit 145 T-Shirt- und 73 Hoodie-Modellen — von 240 g/m² boxy Shirt bis 500 g/m² Polar-Fleece, gewaschen und veredelt im eigenen Haus. Ein Private-Label-Lauf startet ab 50 Stück pro Modell; OEM- und ODM-Programme arbeiten aus Ihrem Tech-Pack.",
  ctas: [
    { href: "/de/contact", label: "Angebot anfragen" },
    { href: "/de/products?fit=oversized", label: "Streetwear-Modelle ansehen" },
  ],
  specs: [
    { label: "Shirt- und Hoodie-Modelle", value: "218" },
    { label: "Baumwollgewicht", value: "240–500 g/m²" },
    { label: "Mindestmenge", value: "ab 50 Stück" },
    { label: "Produktionszeit", value: "21–30 Tage" },
  ],
  intro: {
    title: "Was einen Streetwear-Hersteller unterscheidet",
    paragraphs: [
      "Streetwear ist ein Proportionenspiel auf schwerem Stoff. Ein Hersteller, der nur eine Standardpassform nähen kann, liefert ein Stück, das maßlich oversized ist und trotzdem falsch sitzt — weil Schulterfall, Verhältnis von Brust zu Saum und Rumpflänge sich gemeinsam verschieben müssen. Das sind Schnittentscheidungen, und sie fallen, bevor der erste Meter Stoff zugeschnitten wird.",
      "Der zweite Unterschied ist die Ausrüstung. Säurewäsche, Sprühfärbung, Snow-Wash, Sun-Fade und Distressed-Behandlungen geben Streetwear ihre Oberfläche, und jede davon verändert das Stück nach dem Nähen — einschließlich der Endmaße. Eine Fabrik, die die Wäsche als Nachgedanken behandelt, liefert eine Serie, die anders sitzt als das freigegebene Muster.",
      "Beide Schritte laufen bei uns im Haus: Schnittkonstruktion und Gradierung aus Ihrem Tech-Pack oder aus einem unserer 218 Shirt- und Hoodie-Modelle, danach Veredelung, Wäsche und Private-Label-Ausfertigung auf derselben Fläche. Das macht ein OEM- oder ODM-Programm planbar statt zu einer Kette von Überraschungen.",
    ],
  },
  groups: [
    {
      title: "Oversized & boxy Shirts",
      body: "240–425 g/m² schwerer Baumwoll-Jersey, Drop-Shoulder, breitere Brust und kürzerer Rumpf. Die Basisschicht der meisten Streetwear-Ranges.",
      href: "/de/products?fit=oversized",
    },
    {
      title: "Heavyweight-Hoodies",
      body: "300–500 g/m² Baumwoll-Terry, French Terry und Polar-Fleece mit doppellagiger Kapuze und boxy Rumpf.",
      href: "/de/products?sub=pullover-hoodie",
    },
    {
      title: "Gewaschen & garment-dyed",
      body: "Säurewäsche, Sprühfärbung, Snow-Wash, Sun-Fade und Distressed-Finish nach dem Nähen, damit Nähte die Farbe ungleichmäßig aufnehmen — das ist der Punkt.",
      href: "/de/products?fit=oversized",
    },
    {
      title: "Y2K & Damenpassformen",
      body: "Ripp-Crops, Säurewäsche-Westen und Baby-Tees, auf die engere Streetwear-Silhouette geschnitten statt aus der Herrenpassform herunterskaliert.",
      href: "/de/products",
    },
    {
      title: "Zip & Crewneck",
      body: "Zip-Hoodies und Sweatshirts in denselben Fleecegewichten, als Layer für einen Drop.",
      href: "/de/products?sub=zip-up-hoodie",
    },
    {
      title: "Sets, Shorts & Jersey",
      body: "Baseball-Shorts-Sets, Mesh-Jersey und Street-Shorts in 425 g/m² — die Unterteile, die eine Kapsel schließen.",
      href: "/de/products?sub=shorts",
    },
  ],
  weight: {
    title: "Streetwear-Stoff und Gewicht — was Sie wählen sollten",
    note: "Schicken Sie zwei Referenzstücke, dann gleichen wir den Griff ab, bevor Sie sich auf ein Seriengewicht festlegen. Die Gewichtstoleranz steht im Auftrag, sie wird nicht angenommen.",
    rows: [
      { weight: "200–240 g/m²", fabric: "Jersey aus gekämmter Baumwolle", best: "Sommer-Streetwear, druckgetriebene Drops" },
      { weight: "260–320 g/m²", fabric: "Schwerer Jersey, Baumwolle 16s / 20s", best: "Boxy Shirts, strukturierte Oversized-Schnitte" },
      { weight: "340–425 g/m²", fabric: "Ultra-schwere Baumwolle", best: "Drop-Shoulder, verkürzter Rumpf, blickdicht" },
      { weight: "300–380 g/m²", fabric: "Baumwoll-Terry / French Terry", best: "Hoodies mit weicherem Fall" },
      { weight: "400–500 g/m²", fabric: "Schwerer Terry, Polar-Fleece", best: "Boxy Hoodies, die ihre Form selbst halten" },
    ],
    link: { href: "/fabrics", label: "Stoffe ansehen, die wir führen" },
  },
  finishing: {
    title: "Streetwear-Veredelung und Ausrüstung",
    items: [
      { name: "Siebdruck", body: "Plastisol, wasserbasiert und Discharge, bis 8 Farben pro Platzierung." },
      { name: "Puff- und High-Density-Druck", body: "Erhabene Grafiken für schwere Streetwear-Shirts und Hoodies." },
      { name: "Stickerei", body: "Brustmarken, Ärmeltreffer und 3D-Puff-Stickerei, bis 12 Fäden." },
      { name: "Patches & Applikationen", body: "Gewebte und gestickte Patches, aufgenäht oder über Nähte heißgesiegelt." },
      { name: "Garment-Dye & Wäsche", body: "Säurewäsche, Sprühfärbung, Snow-Wash, Sun-Fade und Distressed-Finish." },
      { name: "Private Label", body: "Gewebte Nackenetiketten, gedruckte Nackenbänder, Saumfähnchen und eigene Polybeutel." },
    ],
    link: { href: "/technology", label: "Wie unsere Veredelungslinien arbeiten" },
  },
  programs: [
    {
      title: "OEM- & ODM-Streetwear-Programm",
      body: "Sie liefern ein Tech-Pack, eine Skizze oder ein Referenzmuster. Schnittkonstruktion, Gradierung, Stoffbeschaffung, Musterüberarbeitung und Serie liegen bei uns, danach Veredelung und Wäsche auf derselben Fläche. Sinnvoll, wenn die Passform Ihre ist und die Wäsche Teil des Designs.",
      href: "/solutions",
      cta: "Cut & Sew ansehen",
    },
    {
      title: "Private-Label-Streetwear",
      body: "Sie nehmen eines unserer 218 Shirt- und Hoodie-Modelle, ändern Stoffgewicht, Farbe und Besätze und setzen Ihre Marke darauf. Schneller und günstiger als ein vollständiges Cut-and-Sew-Programm, und es versendet trotzdem als Ihr Produkt.",
      href: "/de/products?sub=pullover-hoodie",
      cta: "Modelle ansehen",
    },
  ],
  logisticsTitle: "Mindestmenge, Muster und Laufzeit",
  logistics: [
    { label: "Mindestmenge", value: "50 Stück pro Modell und Farbe für Private Label und Logoveredelung. Vollständiges Cut & Sew ab 100 Stück pro Modell und Farbe." },
    { label: "Größen", value: "S bis 4XL je nach Modell. Die Gradierung ist inklusive und wird nicht pro Größe berechnet." },
    { label: "Muster", value: "Passformmuster im Zielgewicht, dann dasselbe Muster nach der vorgesehenen Wäsche, dann die Veredelung. Die Serie startet erst nach schriftlicher Freigabe." },
    { label: "Produktionszeit", value: "21–30 Tage nach Musterfreigabe. Garment-Dye und Wäsche kosten zusätzliche Prozesstage." },
    {
      label: "Etiketten & Verpackung",
      value: "Gewebte Etiketten, gedruckte Nackenetiketten, Saumfähnchen, Pflegeetiketten und Polybeutel, alles im Haus.",
      link: { href: "/labels-tags-packaging", label: "Etiketten und Verpackung für Streetwear" },
    },
    {
      label: "Versand",
      value: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Die Exportdokumente bereiten wir vor; Zölle und Zielkosten liegen bei Ihnen.",
      link: { href: "/global-shipping", label: "Bekleidungsversand aus China" },
    },
  ],
  productsTitle: "Streetwear-Modelle, die bereits laufen",
  productsNote: "Sechs der 218 Shirts und Hoodies in aktueller Produktion, dazu die Y2K- und Set-Modelle darum herum. Bei jedem lassen sich Stoff, Gewicht, Passform, Farbe und Veredelung ändern — sie sind ein Ausgangspunkt, keine feste Karte.",
  productsLink: { href: "/de/products", label: "Alle 331 Modelle ansehen" },
  faqHeading: "Häufige Fragen zur Streetwear-Fertigung",
  faqs: [
    {
      q: "Ab welcher Menge fertigt ein Streetwear-Hersteller?",
      a: "50 Stück pro Modell und Farbe für Private Label und Logoveredelung, Größen innerhalb der 50 mischbar. Ein vollständiges Cut-and-Sew-Programm startet ab 100 Stück pro Modell und Farbe über vier Größen.",
    },
    {
      q: "Kann ich Private Label auf Ihren bestehenden Modellen produzieren?",
      a: "Ja. Wählen Sie ein Shirt- oder Hoodie-Modell, ändern Sie Stoffgewicht, Farbe, Passform und Besätze, und wir ergänzen gewebte Etiketten, Nackendruck, Saumfähnchen und Verpackung. Das ist der schnellste Weg zu einem ersten Streetwear-Drop.",
    },
    {
      q: "Arbeiten Sie für OEM-Streetwear aus einem Tech-Pack?",
      a: "Ja. Wir arbeiten aus Tech-Packs, Skizzen, Referenzstücken oder vermaßten Fotos. Schnittkonstruktion und Gradierung gehören zur Leistung, und Oversized-Schnitte werden nach eigenen Regeln gradert statt aus einer Standardpassform skaliert.",
    },
    {
      q: "Welches Flächengewicht sollten Streetwear-Shirts und -Hoodies haben?",
      a: "Die meisten Streetwear-Shirts liegen zwischen 240 und 320 g/m², bei 340–425 g/m² für ultra-schwere Drop-Shoulder-Schnitte. Hoodies laufen 300–380 g/m² für weicheren Fall und 400–500 g/m², wenn das Stück eine boxy Form selbst halten soll.",
    },
    {
      q: "Können Sie Säurewäsche, Snow-Wash oder Vintage-Wash treffen?",
      a: "Ja. Diese Behandlungen kommen nach dem Nähen, deshalb nehmen Nähte, Säume und Ripp die Farbe ungleichmäßig auf — diese Unregelmäßigkeit ist das Finish. Weil der Prozess das Stück einlaufen lässt, wird das Muster nach der Wäsche freigegeben, nicht davor.",
    },
    {
      q: "Welche Veredelung funktioniert auf schwerer Streetwear am besten?",
      a: "Puff- und High-Density-Siebdruck für große erhabene Grafiken ab 300 g/m², flaches Plastisol für mehrfarbige Flächenmotive und Stickerei für kleine Brustmarken oder Logos, die Industriewäschen überstehen müssen. Die Technik folgt dem Stoffgewicht, nicht umgekehrt.",
    },
    {
      q: "Wie lange dauert ein Streetwear-Serienauftrag?",
      a: "21–30 Tage nach Musterfreigabe. Garment-Dye, Säurewäsche und Distressed-Finish kosten Prozesszeit, und eigens gestrickter Stoff wird pro Projekt kalkuliert.",
    },
    {
      q: "Versenden Sie Streetwear in die EU?",
      a: "Wir versenden FOB Guangzhou oder zu einem von Ihnen benannten Spediteur und bereiten die Exportdokumente vor. Einfuhrzoll und Zielkosten liegen bei Ihnen.",
    },
  ],
  relatedTitle: "Weiterlesen",
  related: [
    { href: "/de/t-shirt-manufacturer", label: "T-Shirt-Hersteller" },
    { href: "/de/custom-hoodie-manufacturer", label: "Hoodie-Hersteller" },
    { href: "/de/custom-pants-manufacturer", label: "Sweathosen-Hersteller" },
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

export default async function GermanStreetwearManufacturerPage() {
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
        { "@type": "ListItem", position: 2, name: "Streetwear Hersteller", item: `${SITE_URL}/de${PAGE_PATH}` },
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
