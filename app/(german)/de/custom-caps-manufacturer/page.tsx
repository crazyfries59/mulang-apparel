import type { Metadata } from "next";
import CategoryLanding, { type LandingConfig } from "@/components/CategoryLanding";
import { getPublicProducts } from "@/lib/content/products";
import { SITE_URL } from "@/lib/site";
import { landingAlternates } from "@/lib/i18n/landing-pages";
import { landingUi } from "@/lib/i18n/ui/landing";

export const revalidate = 600;

const PAGE_PATH = "/custom-caps-manufacturer";
const TITLE = "Caps Hersteller | Cap, Snapback, Bucket Hat & Beanie ab 100 Stück";
const DESCRIPTION =
  "Caps nach Maß ab 100 Stück: 6-Panel-Baseballcaps, Snapbacks, Bucket Hats und Beanies. 3D-Puff-Stickerei, gewebte Patches und Private Label. FOB Guangzhou.";

const FEATURED = [
  "custom-baseball-cap-manufacturer",
  "custom-snapback-manufacturer",
  "custom-bucket-hat-manufacturer",
  "custom-beanie-manufacturer",
];

const config: LandingConfig = {
  eyebrow: "Headwear OEM · Private Label · Stickerei",
  h1: "Caps-Hersteller für Auftragsfertigung",
  lead: "Wir fertigen Headwear in Guangzhou auf derselben Fläche wie unsere Maschenware: 6-Panel-Baseballcaps, Snapbacks mit flachem Schirm, Bucket Hats und Strickbeanies, veredelt mit 3D-Puff-Stickerei, Flachstickerei, gewebten Patches oder Siebdruck. Private-Label-Läufe starten ab 100 Stück pro Modell in gemischten Größen, Erwachsene und Kinder; OEM-Programme arbeiten aus Ihrem Tech-Pack oder einem zugesandten Muster.",
  ctas: [
    { href: "/de/contact", label: "Cap-Angebot anfragen" },
    { href: "/de/products", label: "Headwear-Modelle ansehen" },
  ],
  specs: [
    { label: "Headwear-Blöcke", value: "4" },
    { label: "Mindestmenge", value: "ab 100 Stück" },
    { label: "Produktionszeit", value: "21–30 Tage" },
    { label: "Hauptveredelung", value: "3D-Puff-Stickerei" },
  ],
  /* Twelve blocks from current production, straight under the hero: a buyer
     judges headwear on shape first, so the pictures carry the section and the
     copy below explains what a picture cannot show. */
  styleWall: {
    title: "Headwear aus der Linie",
    note: "6-Panel-Caps, Trucker, Snapbacks, Bucket Hats und Strickware — aktuelle Produktion, keine Renderings.",
    shots: [
      { src: "/images/caps/cap-6panel-navy-script-embroidery-front.webp", alt: "Marineblaue 6-Panel-Baseballcap mit gelber Schriftstickerei auf dem Frontpanel" },
      { src: "/images/caps/cap-baseball-red-3d-embroidery-front.webp", alt: "Rote strukturierte Baseballcap mit weißer 3D-Puff-Beschriftung" },
      { src: "/images/caps/cap-trucker-teal-black-puff-embroidery-front.webp", alt: "Trucker-Cap in Petrol und Schwarz mit 3D-Puff-Stickerei und Mesh-Rückenteil" },
      { src: "/images/caps/cap-snapback-black-white-puff-embroidery-front.webp", alt: "Schwarzer Snapback mit flachem Schirm und weißer 3D-Puff-Beschriftung vorne" },
      { src: "/images/caps/cap-blank-trucker-olive-mesh-back.webp", alt: "Olivfarbene blanke 6-Panel-Cap mit Mesh-Rückenteil, bereit für Private Label" },
      { src: "/images/caps/baseball-cap-front-panel-dart-red.webp", alt: "Rote 5-Panel-Cap mit Abnäher am Frontpanel und Flaggenstickerei" },
      { src: "/images/caps/cap-rhinestone-embroidery-black-front.webp", alt: "Schwarze Cap mit Strasssteinen in Form eines Schreibbuchstabens auf dem Frontpanel" },
      { src: "/images/caps/cap-puff-embroidery-dusty-brown-front.webp", alt: "Staubbraune 6-Panel-Cap mit erhabener 3D-Puff-Stickerei und Glitzerpunkten" },
      { src: "/images/caps/cap-bucket-hat-front.webp", alt: "Orangefarbener Bucket Hat mit kurzem, heruntergeklapptem Schirm und flacher Stickmarke" },
      { src: "/images/caps/cap-bucket-orange-embroidered-side.webp", alt: "Orangefarbener Bucket Hat mit gestickten Badges auf Krone und Schirm" },
      { src: "/images/caps/cap-beanie-rib-knit-smiley-embroidery-front.webp", alt: "Blaue Rippstrick-Beanie mit flach gesticktem Smiley am Umschlag" },
      { src: "/images/caps/cap-baseball-navy-embroidery-side.webp", alt: "Marineblaue Baseballcap von der Seite, mit Stickerei auf dem Seitenpanel" },
    ],
  },
  intro: {
    title: "Was ein Caps-Hersteller richtig machen muss",
    paragraphs: [
      "Eine Cap sieht einfach aus und verhält sich wie ein Präzisionsteil. Sechs Panels müssen sich in einem Punkt treffen, der auf der Krone sitzt und nicht zur Seite dreht; das Frontpanel braucht genug Stand, um 3D-Stickerei zu tragen, ohne einzufallen; und das Schweißband muss den fertigen Umfang halten, nachdem der Stoff gewaschen wurde. Das sind Schnittentscheidungen, getroffen vor dem ersten Zuschnitt.",
      "Veredelung verändert das Stück stärker, als Einkäufer erwarten. Puff-Stickerei bringt Höhe auf ein flach gradertes Panel, ein über eine Naht genähter Lederpatch verschiebt den Schirm, und Metallösen oder eine schwerere Schnalle entscheiden, ob eine Cap hochwertig oder billig wirkt. Bei einer Cap sind Logo und Verarbeitung rund 40 % des Produkts. Wir fertigen Headwear neben unseren Jersey- und Fleecelinien, damit Caps, Shirts und Hoodies eines Drops dieselben Garne, Etiketten und Verpackungsspezifikationen teilen.",
    ],
  },
  groups: [
    {
      title: "6-Panel-Baseballcaps",
      body: "Strukturiert oder unstrukturiert, gebogener Schirm, Baumwoll-Twill oder gebürstete Baumwolle, mit Kunststoffschnalle, Metallverschluss oder Strapback.",
      href: "/de/products/custom-baseball-cap-manufacturer",
      img: "/images/caps/cap-baseball-palm-house-front.webp",
      alt: "Rote 6-Panel-Baseballcap mit Flachstickerei auf dem Frontpanel",
    },
    {
      title: "Snapbacks mit flachem Schirm",
      body: "Breiterer flacher Schirm, höhere Krone und Kunststoff-Snapback, gebaut für große Frontstickerei und Flachstich-Blöcke.",
      href: "/de/products/custom-snapback-manufacturer",
      img: "/images/caps/cap-snapback-black-yellow-front.webp",
      alt: "Schwarzer Snapback mit flachem Schirm, gelbem Schirmrand und gestickter Frontmarke",
    },
    {
      title: "Bucket Hats",
      body: "Kurzer oder weiter heruntergeklappter Schirm aus Baumwolle, Canvas oder pigmentgefärbtem Stoff. Wendbare und faltbare Versionen lassen das Einlagevlies auf einer Seite weg.",
      href: "/de/products/custom-bucket-hat-manufacturer",
      img: "/images/caps/cap-bucket-orange-badges-front.webp",
      alt: "Orangefarbener Bucket Hat mit gestickten Badges rund um die Krone",
    },
    {
      title: "Strickbeanies",
      body: "Ripp- oder Zopfstrick-Umschläge aus Acryl- und Wollmischungen, mit gewebten Etiketten, Lederfähnchen oder Umschlagstickerei. Umschlaglänge und Dehnung werden spezifiziert, nicht angenommen.",
      href: "/de/products/custom-beanie-manufacturer",
      img: "/images/caps/beanie-flat-embroidery-cuff.webp",
      alt: "Vier Rippstrick-Beanies mit einfarbiger Flachstickerei am Umschlag",
    },
    {
      title: "Dad Caps & 5-Panel",
      body: "Weich, unstrukturiert, niedriges Profil. Meist garment-washed für einen getragenen Griff, mit Stoffband und Metallschieber statt Kunststoffschnallen. Camper- und 5-Panel-Blöcke laufen auf derselben Linie.",
      href: "/de/products?fit=regular",
      img: "/images/caps/cap-snapback-flat-brim-front.webp",
      alt: "Schwarze 5-Panel-Cap mit niedrigem Profil, flachem Schirm und Bandverschluss hinten",
    },
    {
      title: "Besätze & Beschläge",
      body: "Gewebte und Lederpatches, Metallösen, eigene Schnallen, Kordeln und Innenband — die Teile, die eine Handelscap von einem Werbegeschenk trennen.",
      href: "/labels-tags-packaging",
      img: "/images/caps/cap-trucker-tan-round-patch-side.webp",
      alt: "Trucker-Cap mit rundem gewebtem Patch vorne und hellbraunem Schirm",
    },
  ],
  weight: {
    title: "Cap-Stoff und Konstruktion — was Sie wählen sollten",
    note: "Schicken Sie eine Cap, die Sie bereits verkaufen, dann gleichen wir Griff, Kronenhöhe und Schirmstabilität ab, bevor gemustert wird. Kronenhöhe und Schirmwölbung stehen im Spezifikationsblatt und bleiben nicht der Musterabteilung überlassen.",
    rows: [
      { weight: "240–280 g/m²", fabric: "Baumwoll-Twill, 6-Panel strukturiert", best: "Handelscaps, die ihre Form halten müssen" },
      { weight: "300–340 g/m²", fabric: "Schwerer gebürsteter Baumwoll-Twill", best: "Premium-Fronts mit 3D-Puff-Stickerei" },
      { weight: "180–220 g/m²", fabric: "Leichte Baumwolle, 5-Panel", best: "Camp Caps, Sommer- und Werbedrops" },
      { weight: "280–320 g/m²", fabric: "Pigmentgefärbter Canvas, unstrukturiert", best: "Gewaschene, eingetragene Dad Caps" },
      { weight: "Acryl / Wollmischung", fabric: "Rippstrick, einfacher oder doppelter Umschlag", best: "Beanies und Winter-Headwear" },
    ],
    link: { href: "/fabrics", label: "Stoffe ansehen, die wir führen" },
  },
  finishing: {
    title: "Cap-Veredelung und Ausrüstung",
    items: [
      { name: "3D-Puff-Stickerei", body: "Erhabene Stickerei mit Schaumunterlage für Frontpanels, bis 12 Fäden. Sie baut Höhe auf, deshalb wird das Panel dafür gradiert." },
      { name: "Flachstickerei", body: "Flachstich-Marken für Seitenpanels, Rückenbögen und Umschläge, wo Puff die Form verziehen würde." },
      { name: "Siebdruck", body: "Plastisol- und wasserbasierter Druck für große Flächenmotive, meist auf unstrukturierten oder 5-Panel-Körpern." },
      { name: "Gewebte & Lederpatches", body: "Gewebte Etiketten und lasergeschnittene Leder- oder Wildlederpatches, flach oder über eine Naht genäht." },
      { name: "Metallbesätze & Ösen", body: "Messingösen, Metallschließen, eigene Druckknöpfe und Innenband für ein Handelsfinish." },
      { name: "Private Label", body: "Gewebte Innenetiketten, Größenschilder, Hangtags und Polybeutel, abgestimmt auf den Rest des Drops." },
    ],
    link: { href: "/technology", label: "Wie unsere Veredelungslinien arbeiten" },
  },
  programs: [
    {
      title: "Private-Label-Caps auf unseren Blöcken",
      body: "Sie nehmen einen unserer vier Headwear-Blöcke, ändern Stoff, Farbe, Schirm und Besätze und bringen Ihre Stickerei und Etiketten darauf. Der schnellste und günstigste Weg zu einem ersten Headwear-Lauf, und es versendet trotzdem als Ihr Produkt.",
      href: "/de/products",
      cta: "Headwear-Blöcke ansehen",
    },
    {
      title: "OEM & ODM aus Ihrem Tech-Pack",
      body: "Sie senden ein Tech-Pack, eine Skizze oder eine Cap, die getroffen werden soll. Schnitt, Kronen- und Schirmspezifikation, Musterrunden und Serie liegen bei uns, die Veredelung läuft im Haus. Sinnvoll, wenn die Form Ihre ist.",
      href: "/solutions",
      cta: "Cut & Sew ansehen",
    },
  ],
  logisticsTitle: "Mindestmenge, Muster und Laufzeit",
  logistics: [
    {
      label: "Mindestmenge",
      value: "100 Stück pro Modell und Farbe, Größen innerhalb der 100 mischbar, Erwachsenen- und Kindergrößen im selben Lauf.",
    },
    {
      label: "Muster",
      value: "Ein Vorserienmuster im Zielstoff und mit der Zielveredelung, eine zweite Runde nur, wenn Krone oder Schirm korrigiert werden müssen. Die Serie startet nach schriftlicher Freigabe.",
    },
    {
      label: "Produktionszeit",
      value: "21–30 Tage nach Musterfreigabe, je nach Stickfläche und Anzahl der eigens gefertigten Besätze.",
    },
    {
      label: "Stoff & Farbe",
      value: "Baumwoll-Twill, gebürstete Baumwolle, Canvas, Polyester und Acryl, in Lagerfarben oder nach Pantone gefärbt.",
    },
    {
      label: "Etiketten & Verpackung",
      value: "Gewebte Innenetiketten, Größenschilder, Hangtags und Polybeutel, im Haus gefertigt und auf den übrigen Auftrag abgestimmt.",
      link: { href: "/labels-tags-packaging", label: "Etiketten und Verpackung" },
    },
    {
      label: "Versand",
      value: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Die Exportdokumente bereiten wir vor; Zölle und Zielkosten liegen bei Ihnen.",
      link: { href: "/global-shipping", label: "Bekleidungsversand aus China" },
    },
  ],
  productsTitle: "Headwear, die wir bereits produzieren",
  productsNote: "Die vier Blöcke in aktueller Produktion. Bei jedem lassen sich Stoff, Kronenhöhe, Schirmform, Verschluss und Veredelung ändern — sie sind ein Ausgangspunkt, keine feste Karte.",
  productsLink: { href: "/de/products", label: "Alle Headwear-Modelle ansehen" },
  productCovers: {
    "custom-baseball-cap-manufacturer": "/images/caps/cap-baseball-palm-house-front.webp",
    "custom-snapback-manufacturer": "/images/caps/cap-snapback-flat-brim-front.webp",
    "custom-bucket-hat-manufacturer": "/images/caps/cap-bucket-hat-front.webp",
  },
  gallery: {
    title: "Cap-Konstruktion und Veredelung im Detail",
    note: "Aufnahmen aus der Linie: Kronen- und Panelaufbau, Innenband und Etikett, Snap- und Strapback-Verschlüsse sowie die Stick- und Patch-Arbeit auf Front- und Seitenpanels. Die Technik folgt dem Panel, nicht dem Motiv.",
    shots: [
      { src: "/images/caps/cap-detail-3d-embroidery-front.webp", alt: "3D-Puff-Stickerei auf dem Frontpanel einer schwarzen 6-Panel-Cap", caption: "3D-Puff-Stickerei auf dem Frontpanel" },
      { src: "/images/caps/cap-detail-side-panel.webp", alt: "Perforiertes Seitenpanel einer Cap für Belüftung", caption: "Perforiertes Seitenpanel" },
      { src: "/images/caps/cap-detail-snap-closure-back.webp", alt: "Kunststoff-Snapback-Verschluss auf der Rückseite einer Cap", caption: "Snapback-Verschluss" },
      { src: "/images/caps/cap-detail-inside-sweatband.webp", alt: "Innenband und Innenverarbeitung einer Cap", caption: "Schweißband und Innenband" },
      { src: "/images/caps/cap-detail-interior-label.webp", alt: "Gewebtes Innenetikett und Größenschild in einer Cap", caption: "Gewebtes Etikett und Größenschild" },
      { src: "/images/caps/cap-detail-trucker-leather-patch.webp", alt: "Trucker-Cap mit gewebtem Lederoptik-Patch und Mesh-Rückenteil", caption: "Trucker-Mesh und Patch" },
      { src: "/images/caps/cap-detail-rhinestone-embroidery.webp", alt: "Strasssteine und Flachstickerei auf einer schwarzen Cap", caption: "Strass und Flachstickerei" },
      { src: "/images/caps/beanie-applique-patch-cuff.webp", alt: "Kettenstich-Applikationsbuchstaben und runder gewebter Patch am Rippstrick-Umschlag", caption: "Applikation und gewebtes Etikett" },
    ],
  },
  /* Beanie cuff treatments: the knit is decorated once the cuff is finished, so
     the method is a construction choice, not just artwork. */
  craftStrip: {
    title: "Beanie-Veredelung — Patch, Stickerei und Strass",
    note: "Beanies werden veredelt, wenn der Umschlag gestrickt und umgelegt ist; die Technik muss deshalb mit dem Ripp arbeiten und nicht quer darüber. Drei Umschlag-Techniken aus der Linie, auf demselben Rippstrickblock in verschiedenen Farbstellungen.",
    placement: "afterProducts",
    items: [
      {
        src: "/images/caps/beanie-applique-patch-cuff.webp",
        alt: "Fünf Rippstrick-Beanies mit kettengestickten Applikationsbuchstaben auf der Krone und runden gewebten Patches am Umschlag",
        label: "Applikations-Patches",
        body: "Kettenstich-Buchstaben aus Twill auf der Krone, dazu ein runder gewebter Patch am Umschlag. Die schwerste der drei Techniken und die mit der größten Stichfläche auf einer Strickware.",
      },
      {
        src: "/images/caps/beanie-flat-embroidery-cuff.webp",
        alt: "Vier Rippstrick-Beanies mit einfarbiger Flachstickerei am Umschlag: Buchstabe, Stern, Smiley und Bergsilhouette",
        label: "Flachstickerei",
        body: "Einfarbige Marken, direkt auf die Umschlagfalte gestickt — ein Buchstabe, ein Stern, ein Smiley oder eine Berglinie. Eine niedrige Stichzahl verhindert, dass das Ripp nach dem Waschen zusammenzieht.",
      },
      {
        src: "/images/caps/beanie-rhinestone-cuff.webp",
        alt: "Vier Rippstrick-Beanies mit Strass- und Hotfix-Kristallen am Umschlag in Blumen-, Sternbild- und Paisleymotiven",
        label: "Strass & Kristall",
        body: "Hotfix-Kristalle am Umschlag in Blumen-, Sternbild- oder Paisleymotiven. Unter Licht metallisch, deshalb hält es am besten auf Schwarz, Marine und dunklem Grün.",
      },
    ],
  },
  faqHeading: "Häufige Fragen zur Cap-Fertigung",
  faqs: [
    {
      q: "Ab welcher Menge fertigen Sie Caps?",
      a: "100 Stück pro Modell und Farbe, Größen innerhalb der 100 mischbar. Erwachsenen- und Kindergrößen können zusammen laufen, damit ein erster Auftrag keine vollständige Größenskalierung braucht.",
    },
    {
      q: "Was kostet eine Cap nach Maß?",
      a: "Der Preis folgt dem Block, dem Stoff und der Stichzahl, nicht dem Cap-Typ. Eine 6-Panel-Cap aus Baumwoll-Twill mit einfarbiger Frontmarke liegt am unteren Ende; ein Snapback aus gebürstetem Twill mit 3D-Puff über die ganze Front, gewebtem Seitenpatch und Metallösen am oberen. Schicken Sie das Motiv, dann kalkulieren wir eine echte Spezifikation.",
    },
    {
      q: "Können Sie ein Cap-Muster treffen, das ich bereits habe?",
      a: "Ja. Senden Sie die Cap oder Fotos mit Maßen: Kronenhöhe, Schirmlänge und Wölbung, Panelanzahl, Verschluss und Breite des Schweißbands. Wir treffen zuerst die Form, dann den Stoffgriff, dann die Veredelung.",
    },
    {
      q: "Welche Veredelung ist für Caps am besten?",
      a: "3D-Puff für Frontpanels, die aus der Distanz lesbar sein müssen; Flachstickerei für Seiten- und Rückenmarken; Siebdruck für große Flächenmotive; gewebte oder Lederpatches, wo das Design eine harte Kante braucht. Die Technik folgt dem Panel, nicht dem Motiv.",
    },
    {
      q: "Wie lange dauert ein Cap-Auftrag?",
      a: "21–30 Tage nach Musterfreigabe bei den meisten gestickten Aufträgen. Eigene Metallbesätze, stückgefärbter Stoff und hohe Stichzahlen kosten Tage; wir kalkulieren pro Modell statt anzunehmen.",
    },
    {
      q: "Fertigen Sie Caps passend zu einem T-Shirt- oder Hoodie-Auftrag?",
      a: "Ja — die meisten Headwear-Aufträge kommen genau daher. Garne, gewebte Etiketten, Hangtags und Polybeutel werden mit der Bekleidung spezifiziert, damit die Cap als Teil desselben Drops wirkt.",
    },
    {
      q: "Sind Caps auch in Kindergrößen möglich?",
      a: "Ja. Kindergrößen werden auf demselben Block gradiert, und der Verschluss wird auf den kleineren Umfang angepasst, nicht einfach verkleinert.",
    },
    {
      q: "Versenden Sie Caps in die EU?",
      a: "FOB Guangzhou oder zu einem von Ihnen benannten Spediteur. Die Exportdokumente bereiten wir vor; Zölle und Zielkosten liegen bei Ihnen.",
    },
  ],
  relatedTitle: "Weiterlesen",
  related: [
    { href: "/de/products/custom-baseball-cap-manufacturer", label: "Baseballcaps nach Maß" },
    { href: "/de/products/custom-snapback-manufacturer", label: "Snapbacks nach Maß" },
    { href: "/de/products/custom-bucket-hat-manufacturer", label: "Bucket Hats nach Maß" },
    { href: "/de/products/custom-beanie-manufacturer", label: "Beanies nach Maß" },
    { href: "/de/t-shirt-manufacturer", label: "T-Shirt-Hersteller" },
    { href: "/de/custom-streetwear-manufacturer", label: "Streetwear-Hersteller" },
    { href: "/de/products", label: "Alle 331 Modelle" },
  ],
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: landingAlternates(PAGE_PATH, `/de${PAGE_PATH}`),
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "de_DE", url: `${SITE_URL}/de${PAGE_PATH}` },
};

export default async function GermanCapsManufacturerPage() {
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
        { "@type": "ListItem", position: 2, name: "Caps Hersteller", item: `${SITE_URL}/de${PAGE_PATH}` },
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
