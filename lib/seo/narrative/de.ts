/**
 * German product-page copy.
 *
 * Written as German, not translated from English. Three things forced the
 * rewrite rather than a substitution:
 *
 * 1. Word order. German puts the finite verb last in a subordinate clause, so
 *    "which is why it works across most of the year" cannot be mapped onto
 *    "weshalb es das ganze Jahr über funktioniert" — the clause has to be
 *    rebuilt around the verb.
 * 2. Weight notation. A German buyer reads 320 g/m², and 320 gsm immediately
 *    marks the page as written for someone else.
 * 3. Noun gender. Inserting a garment noun into a German sentence drags an
 *    article and a case ending with it ("an einem T-Shirt" but "an einer Hose"),
 *    so the noun is set as a lead-in label and the sentences talk about
 *    "dieses Modell". That keeps every sentence grammatical for every shelf.
 *
 * The pools are as deep as the English ones: two styles at the same weight in
 * the same shelf must still read differently, or the pages come back as near
 * duplicates in German the way they did in English on 2026-11-16.
 */
import type { Product } from "@/app/(site)/products/data";
import { cleanValue, firstValue, weightNumber, type NarrativeLocale, type PickFn } from "./types";

const NOUN: Record<string, string> = {
  "t-shirts": "T-Shirt",
  hoodies: "Hoodie",
  pants: "Hose",
  denim: "Denim-Modell",
  shirt: "Hemd",
  dresses: "Kleid",
  sweater: "Strickmodell",
  sleepwear: "Nachtwäsche",
  swimwear: "Badebekleidung",
  jersey: "Trikot",
  "kids-wear": "Kinderartikel",
  baby: "Babyartikel",
  accessories: "Kopfbedeckung",
  "fishing-shirt": "Angelhemd",
};

const SUB_NOUN: Record<string, string> = {
  "short-sleeve": "Kurzarm-Shirt",
  "long-sleeve": "Langarm-Shirt",
  "tank-top": "Tanktop",
  polo: "Poloshirt",
  shorts: "Shorts",
  sweatpants: "Sweathose",
  "pullover-hoodie": "Pullover-Hoodie",
  "zip-up-hoodie": "Zip-Hoodie",
  "crewneck-sweatshirt": "Crewneck-Sweatshirt",
};

/* Material names are translated because a buyer reads them, but the percentage
   and the order stay as recorded — "100 % Baumwolle" is the same claim as
   "100% Cotton", not a rounded one. Anything unmapped is left as recorded
   rather than guessed at. */
const MATERIAL: [RegExp, string][] = [
  [/cotton\s*\/\s*polyester/gi, "Baumwolle/Polyester"],
  [/polyester\s*\/\s*cotton/gi, "Polyester/Baumwolle"],
  [/cotton\s*\/\s*spandex/gi, "Baumwolle/Elasthan"],
  [/cotton\s*\/\s*elastane/gi, "Baumwolle/Elasthan"],
  [/french\s+terry/gi, "French Terry"],
  [/cotton/gi, "Baumwolle"],
  [/polyester/gi, "Polyester"],
  [/spandex|elastane/gi, "Elasthan"],
  [/viscose|rayon/gi, "Viskose"],
  [/linen/gi, "Leinen"],
  [/wool/gi, "Wolle"],
  [/silk/gi, "Seide"],
  [/acrylic/gi, "Acryl"],
  [/bamboo/gi, "Bambus"],
  [/cashmere/gi, "Kaschmir"],
  [/nylon/gi, "Nylon"],
  [/modal/gi, "Modal"],
];

const deMaterial = (value: string) => {
  let out = value;
  for (const [pattern, replacement] of MATERIAL) out = out.replace(pattern, replacement);
  return out.replace(/%\s*/g, " % ").replace(/\s{2,}/g, " ").trim();
};

/* Attribute values arrive in English. Map the ones a buyer reads; leave the rest
   untouched so a value we have not listed never turns into a wrong claim. */
const TERM: Record<string, string> = {
  oversized: "Oversized",
  boxy: "Boxy",
  regular: "Regular",
  relaxed: "Relaxed",
  slim: "Slim",
  straight: "Straight",
  solid: "Uni",
  washed: "gewaschen",
  vintage: "Vintage",
  distressed: "distressed",
  men: "Herren",
  women: "Damen",
  unisex: "Unisex",
  kids: "Kinder",
  casual: "Freizeit",
  sport: "Sport",
  street: "Street",
  work: "Arbeit",
};

const term = (value: string) => {
  const key = value.trim().toLowerCase();
  return TERM[key] ?? deMaterial(value);
};

/** "50 pcs" → "50 Stück"; anything unexpected is passed through unchanged. */
const deMoq = (value: string) =>
  value.replace(/(\d[\d.,]*)\s*pcs?\b/gi, "$1 Stück").replace(/(\d[\d.,]*)\s*days?\b/gi, "$1 Tage");

const deLead = (value: string) =>
  value.replace(/(\d+)\s*-\s*(\d+)\s*days?/gi, "$1–$2 Tage").replace(/(\d+)\s*days?/gi, "$1 Tage");

function weightParagraph(weight: number, noun: string, material: string): string {
  const w = weight;

  if (w < 180) {
    return `${noun}, ${w} g/m²: Dieser Stoff ist leicht, und das heißt Fall statt Form – er legt sich an den Körper, trocknet schnell und lässt sich flach zusammenlegen. Leichtigkeit ist zugleich die Größe, bei der Einkäufer am häufigsten danebenliegen: ${material} in ${w} g/m² und in ${w + 30} g/m² verhält sich nach der ersten Wäsche wie zwei verschiedene Materialien. Klären Sie das Gewicht deshalb am Muster in der Hand, bevor Sie sich auf eine Serienfarbe festlegen.`;
  }
  if (w < 220) {
    return `${noun}, ${w} g/m²: Das ist das übliche Sommergewicht – schwer genug, damit Kragen und Saum stehen, leicht genug, um einen Sommer lang nicht wie eine Lage zu wirken. Weil diese Stärke am häufigsten bestellt wird, versteckt sie zugleich am längsten einen Unterschied von 20 g/m²: Fragen Sie nach dem Gewicht nach der Wäsche, nicht davor, und prüfen Sie es an einem Muster aus ${material} statt auf einem Foto.`;
  }
  if (w < 260) {
    return `${noun}, ${w} g/m²: Ein mittleres Gewicht. Es hält eine Form, ohne vom Körper abzustehen, und funktioniert deshalb in gemäßigten Märkten fast das ganze Jahr. Zwischen ${w} und ${w + 20} g/m² zeigt sich der Unterschied vor allem an Saum und Schulter – der schwerere Stoff fällt gerader, der leichtere gibt nach. Entscheiden Sie das, bevor der Schnitt gradiert wird.`;
  }
  if (w < 320) {
    return `${noun}, ${w} g/m²: Das ist Heavyweight, und das verändert die Silhouette stärker als jede Veredelung. Der Stoff hängt gerade, statt dem Körper zu folgen, deshalb müssen Drop-Shoulder und Rumpfbreite auf dieses Gewicht zugeschnitten sein. Einkäufer greifen zu diesem Gewicht, wenn die Passform noch aus einigen Metern Entfernung lesbar sein soll. Bestätigen Sie das Gewicht nach der Wäsche: ${material} mit ${w} g/m² kann danach messbar leichter ausfallen.`;
  }
  if (w < 380) {
    return `${noun}, ${w} g/m²: Das ist der Kernbereich für Fleece – die Stärke, auf die sich die meisten Private-Label-Programme festlegen, weil sie eine boxige oder gerade Form hält, ohne ein reines Winterstück zu werden. Die Form kommt hier aus dem Stoff selbst, deshalb darf der Schnitt einfach bleiben: ein klarer Rumpf, ein sauberes Rippbündchen und ein Bund, der nach einer Saison noch Spannung hat. Senden Sie ein Referenzstück, dann gleichen wir den Griff ab und nicht nur die Zahl.`;
  }
  if (w < 450) {
    return `${noun}, ${w} g/m²: Ein schwerer Stoff, der vom Körper absteht und eine weite oder boxige Silhouette aus sich selbst hält – die Form steckt im Material, nicht in einer Einlage. Am Modell heißt das: Das Bein oder der Rumpf bleibt, wo er hingelegt wird, und genau deshalb gehen Einkäufer von 350 g/m² nach oben. Es heißt aber auch, dass Nähte und Bund für dieses Gewicht gebaut sein müssen, sonst zieht sich das Stück nach dem Waschen aus der Form.`;
  }
  return `${noun}, ${w} g/m²: Das ist das obere Ende unserer Palette – dicht, strukturiert und in der Hand unmissverständlich schwer. Stoff in dieser Stärke fällt nicht, er trägt, deshalb passt er zu weiten Beinen, boxigen Rümpfen und Stücken, bei denen das Gewicht das Design ist. Er ist zugleich der langsamste in der Fertigung: schwerere Ware bedeutet langsameres Nähen und längere Waschgänge, und wir bestätigen den Termin, bevor Sie sich festlegen, nicht danach.`;
}

const WEIGHT_NOTES = [
  "Fragen Sie nach dem Gewicht nach der Wäsche, nicht nach dem Rohgewicht – ein Fleece mit 350 g/m² kann nach Waschen und Trocknen näher an 330 liegen.",
  "Der Einlauf wird in der Ausrüstung festgelegt, nicht im Schnitt. Wir schrumpfen gegen Ihr Ziel vor und bestätigen die Toleranz schriftlich vor der Serie.",
  "Der Griff hängt bei diesem Gewicht stärker von der Garnfeinheit und der Rauigkeit ab als von der Zahl selbst, deshalb können zwei Muster mit gleichem g/m² eine Saison auseinanderliegen.",
  "Wenn Sie ein Stück eines Wettbewerbers nachbauen wollen, senden Sie es: Wir lesen Gewicht, Garnfeinheit und Stichdichte daraus ab, statt aus einer Produktbeschreibung zu raten.",
  "Farbgleichheit über eine Serie kommt aus einer Färbepartie; teilen Sie dieselbe Bestellung auf zwei Partien, sieht man das an den Nähten im Verkaufslicht.",
  "Der Kostenunterschied zu der Stufe darunter liegt im Garn, nicht in der Näherei – deshalb bewegt sich das Angebot, wenn sich das Gewicht bewegt.",
  "Zwei Webereien können dieselbe Zahl anbieten und Stoffe liefern, die eine ganze Stufe auseinanderliegen; wir arbeiten deshalb am gemessenen Muster und nicht am Etikett der Rolle.",
  "Die Zahl auf dem Datenblatt der Weberei entsteht vor der Ausrüstung. Beim Kunden an kommt das Gewicht, das Waschen, Trocknen und Kalandern überstanden hat.",
  "Unter 200 g/m² zählt die Garnfeinheit mehr als die Zahl selbst – eine feinere Nummer bei gleichem Gewicht wirkt leichter und trägt sich bei Feuchtigkeit kühler.",
  "Über 320 g/m² muss das Nähgarn mit dem Stoff wechseln. Wird das übersehen, kräuseln sich die Nähte bei der ersten Wäsche und liegen nie wieder flach.",
  "Wenn ein Druck ohne Durchscheinen halten soll, setzt die Farbe die Untergrenze, nicht der Schnitt. Wir prüfen die Kombination, bevor sie in ein Angebot geht.",
  "Gewicht treibt die Fracht ebenso wie die Kosten: schwerere Ware ergibt weniger Stück pro Karton, was den Landed Price stärker bewegt, als der Stückpreis vermuten lässt.",
];

function specSentence(product: Product, pick: PickFn): string | null {
  const material = cleanValue(product.intro?.Material) ?? cleanValue(product.fabric);
  const sizes = cleanValue(product.sizes) ?? cleanValue(product.intro?.Size);

  if (!material && !sizes) return null;

  const bits: string[] = [];
  if (material) bits.push(deMaterial(material));
  if (sizes) bits.push(`Größenlauf ${sizes}`);

  /* The feature note in the record is English source text. It is left out of the
     German sentence rather than pasted in, because a German page with an English
     half-sentence reads as untranslated — the spec table still shows it as data. */
  return pick(
    [
      `Im Datenblatt steht: ${bits.join(", ")}.`,
      `Auf dem Bogen ist das Stück mit ${bits.join(", ")} geführt.`,
      `Der Datensatz nennt ${bits.join(", ")}.`,
      `Die Fertigung arbeitet nach ${bits.join(", ")}.`,
      `Als Spezifikation gilt ${bits.join(", ")}.`,
      `Der Line Sheet gibt ${bits.join(", ")} an.`,
    ],
    "spec",
  );
}

function cutParagraph(product: Product, pick: PickFn): string | null {
  const fit = product.attrs?.fit?.filter(Boolean) ?? [];
  const look = product.attrs?.look?.filter(Boolean) ?? [];
  const composition = product.attrs?.composition?.filter(Boolean) ?? [];
  const intendedFor = firstValue(product.attrs?.for);
  const occasion = firstValue(product.attrs?.occasion);
  const fabric = product.attrs?.fabric?.filter(Boolean) ?? [];

  const parts: string[] = [];
  if (fit.length) parts.push(`Schnitt ${fit.map(term).join(" und ")}`);
  if (look.length) parts.push(`Oberfläche ${look.map(term).join(" und ")}`);
  if (composition.length) parts.push(`Material ${composition.map(deMaterial).join(" und ")}`);
  else if (fabric.length) parts.push(`Stoff ${fabric.map(deMaterial).join(" und ")}`);

  const opening = parts.length
    ? pick(
        [
          `Dieses Modell ist ${parts.join(", ")}.`,
          `Das Stück selbst ist ${parts.join(", ")}.`,
          `In der jetzigen Form ist es ${parts.join(", ")}.`,
          `So wie es im Programm steht: ${parts.join(", ")}.`,
          `Die Version im Katalog ist ${parts.join(", ")}.`,
        ],
        "cut-open",
      )
    : null;

  const audience = pick(
    [
      intendedFor && occasion
        ? ` Im Programm steht es bei den ${term(intendedFor)}-Teilen, und es ist der Schnitt, der am häufigsten für ${term(occasion)} angefragt wird.`
        : intendedFor
          ? ` Im Programm steht es bei den ${term(intendedFor)}-Teilen.`
          : occasion
            ? ` Es ist der Schnitt, der am häufigsten für ${term(occasion)} angefragt wird.`
            : ` Es ist einer der Blöcke, die wir am häufigsten gradieren, deshalb ist der Schnitt bereits gesetzt.`,
      intendedFor && occasion
        ? ` Einkäufer finden es in der ${term(intendedFor)}-Linie und bestellen es überwiegend für ${term(occasion)}.`
        : intendedFor
          ? ` Einkäufer finden es in der ${term(intendedFor)}-Linie.`
          : occasion
            ? ` Das meiste Volumen auf diesem Block geht in ${term(occasion)}.`
            : ` Der Block ist hier gut eingeführt, deshalb kostet das Gradieren keinen Aufpreis.`,
      intendedFor
        ? ` Es gehört zum ${term(intendedFor)}-Teil des Programms${occasion ? `, überwiegend für ${term(occasion)}` : ""}.`
        : occasion
          ? ` Das Volumen landet hier überwiegend in ${term(occasion)}.`
          : ` Der Schnitt ist oft gradiert, hier muss nichts neu gezeichnet werden.`,
    ],
    "cut-audience",
  );

  const tail = pick(
    [
      `Nichts davon ist fest: Passform, Oberfläche und Mischung lassen sich nach Ihrem Spezifikationsblatt neu aufsetzen, und wenn die Zusammensetzung nicht passt, beschaffen wir das Garn, statt still zu substituieren.`,
      `Alle drei Punkte sind veränderbar – Gradierung, Oberfläche und Garnmischung folgen Ihrem Blatt, und eine Substitution passiert nie ohne Ihre Freigabe am Muster.`,
      `Nehmen Sie das als Ausgangspunkt, nicht als Grenze: Der Block lässt sich neu gradieren, die Oberfläche neu fahren und die Mischung neu setzen, bevor das erste Muster geschnitten wird.`,
      `Jeder dieser Punkte ist eine Entscheidung, die Sie verschieben können. Passform, Oberfläche und Zusammensetzung werden pro Auftrag neu aufgesetzt, und das Garn wird nach Ihrer Freigabe eingekauft, nicht nach Lagerbestand.`,
      `Nichts in dieser Liste ist fixiert. Der Schnitt wird nach Ihren Maßen gradiert, die Oberfläche kommt aus dem Musterbuch, und die Mischung ergibt sich aus der Garnbestellung.`,
      `Wo Ihre Vorgabe abweicht, ändern sich Schnitt, Oberfläche oder Garn vor der Musterung – nicht nach der Serie, wenn der einzige Hebel der Preis ist.`,
      `Lesen Sie es als Voreinstellung und nicht als Einschränkung: Block, Oberflächenbehandlung und Fasermix werden gegen Ihr Tech Pack neu aufgebaut.`,
      `Diese drei Punkte lohnt es sich früh zu klären, denn nach der Gradierung kostet eine Änderung einen Schnitt, nach der Serie eine Saison.`,
    ],
    "cut-tail",
  );

  return opening ? `${opening}${audience} ${tail}` : null;
}

const CATEGORY_CRAFT: Record<string, string> = {
  "t-shirts":
    "Siebdruck mit Plastisol, Wasser- oder Dischargefarbe, Digitaldruck für kleine Auflagen, Puff- und Flockdruck für Struktur, Stickerei und Applikation auf Brust oder Ärmel sowie Stückfärbung, wenn die Farbe im Stoff sitzen soll statt darauf",
  hoodies:
    "Puffdruck, Flachsiebdruck, Stickerei und Chenille-Patches, Applikation sowie Stückveredelung wie Säurewäsche, Sprayfärbung und Distressed-Wash nach dem Nähen",
  pants:
    "Säurewäsche, Snow-Wash, Sprayfärbung und Stückfärbung, dazu Stickerei, Applikation und Siebdruck auf Oberschenkel oder Saum",
  accessories:
    "3D-Puffstickerei, Flachstickerei, Chenille- und Webpatches, Applikation, Strass und Metallbeschläge",
  denim:
    "Stone-Wash, Enzymwäsche, Laser-Fading, Whiskering und Handschleifen, darüber Stickerei und bedruckte Twill-Patches",
  dresses:
    "Digital- und Rotationsdruck, Stickerei, handgesetzte Perlen und Smokarbeit, dazu Stückfärbung für gewaschene Farbe",
  sweater:
    "Jacquard, Intarsia, Zopf- und Glattstrick, mit Stickerei und Applikation als Abschluss",
  shirt:
    "garngefärbte Karos, Digital- und Rotationsdruck, Stickerei und Stückwäsche für einen weicheren Griff",
};

const DEFAULT_CRAFT =
  "Siebdruck, Digitaldruck, Stickerei, Applikation und Stückfärbung, nach dem Nähen aufgebracht, damit die Nähte die Farbe so annehmen wie der Stoff";

const SUB_CRAFT: Record<string, string> = {
  shorts:
    "Stückwäsche und Snow-Wash auf Terry oder Mesh, dazu Siebdruck am Bein und Stickerei am Saum",
  sweatpants:
    "Säurewäsche, Snow-Wash und Sprayfärbung auf Fleece oder Terry, mit Stickerei und Applikation an Oberschenkel und Saum",
  "pullover-hoodie": "Puffdruck, Chenille-Patches, Stickerei und Stückfärbung auf angerautem Fleece",
  "zip-up-hoodie": "Stickerei, Applikation und Siebdruck, dazu gewaschene und stückgefärbte Oberflächen",
  "crewneck-sweatshirt": "Siebdruck, Stickerei, Applikation und Stückfärbung auf Loopback-Terry",
  polo: "garngefärbter Kragen und Ärmelbund, Bruststickerei, Placket-Tipping und Stückwäsche",
  "tank-top": "Siebdruck, Transferdruck und Stickerei auf schmalem Trägerkörper",
  "long-sleeve": "Siebdruck auf dem Rumpf, Ärmeldruck, Bündchenstickerei und Stückfärbung",
  "short-sleeve": "Siebdruck, Puffdruck, Stickerei und Stückfärbung auf geradem Rumpf",
};

function craftParagraph(product: Product, pick: PickFn): string {
  const craft = SUB_CRAFT[product.sub] ?? CATEGORY_CRAFT[product.cat] ?? DEFAULT_CRAFT;

  const opener = pick(
    [
      `Die Veredelung kann hier bis zu Folgendem gehen: ${craft}.`,
      `Auf diesem Körper sind diese Wege offen: ${craft}.`,
      `Für ein Stück wie dieses ist der übliche Satz: ${craft}.`,
      `Druck und Oberfläche decken hier ab: ${craft}.`,
      `Auf diesem Block liest sich das Veredelungsmenü so: ${craft}.`,
      `Was auf dieses Stück kann: ${craft}.`,
    ],
    "craft-open",
  );

  const closing = pick(
    [
      `Druck und Stickerei werden pro Platzierung kalkuliert, nicht pro Stück – ein Brustmotiv kostet deshalb weniger als eine volle Rückenfläche. Das klärt man vor dem Design der Kollektion, nicht danach.`,
      `Jede Platzierung wird einzeln bepreist, weshalb ein kleines Motiv links auf der Brust deutlich unter einem vollen Rücken liegt. Legen Sie die Platzierungskarte fest, bevor die Kollektion gezeichnet wird.`,
      `Weil jede Platzierung eigene Kosten trägt, verändert ein Logo, das von hinten nach vorn wandert, das Angebot. Einigen Sie sich zuerst auf das Platzierungsschema.`,
      `Jede Platzierung hat ihren eigenen Preis, ein Ärmelmotiv und ein voller Rücken sind also nicht dasselbe Gespräch. Klären Sie die Positionen vor der Musterung.`,
      `Nicht die Menge, sondern die Platzierung treibt hier den größten Teil der Veredelungskosten: ein Brustmotiv ist günstig, eine Rückenfläche nicht. Planen Sie das Layout früh.`,
      `Die Kosten entstehen Platzierung für Platzierung, deshalb ist der Druckplan das Erste, worauf man sich einigt, nicht das Letzte.`,
      `Brustmotiv und voller Rücken liegen an den entgegengesetzten Enden der Preisliste. Entscheiden Sie das Drucklayout, bevor die Kollektion freigegeben wird.`,
      `Die Kalkulation läuft pro Platzierung, deshalb ist die günstigste Version eines Designs meist ein kleineres Motiv an besserer Stelle – ein Blick wert, bevor etwas gebucht wird.`,
    ],
    "craft-close",
  );

  const extras = pick(
    [
      `Webetiketten, bedrucktes Nackenband, Hangtags und Polybeutel laufen im selben Auftrag mit.`,
      `Etiketten, Nackenband, Hangtags und Beutel kommen über denselben Fertigungsauftrag.`,
      `Markenetiketten, Größenschilder, Swing Tags und Polybeutel stehen auf derselben Bestellung.`,
      `Gewebte Hauptetiketten, Pflegeetiketten, Hangtags und Verpackungsbeutel gehören zum selben Lauf.`,
      `Zutaten – Hauptetikett, Nackendruck, Swing Tag, Polybeutel – werden mit dem Kleidungsstück bestellt, nicht separat.`,
      `Private-Label-Zutaten, vom Hauptetikett bis zum Polybeutel, werden mit dem Stück kalkuliert.`,
    ],
    "craft-extras",
  );

  return `${opener} ${closing} ${extras}`;
}

function orderParagraph(product: Product, pick: PickFn): string {
  const sizes = cleanValue(product.sizes) ?? cleanValue(product.intro?.Size);
  const sizeRun = sizes ?? "XS bis 2XL bei den meisten Modellen, bis 4XL auf Anfrage";
  const moq = deMoq(product.moq);
  const lead = deLead(product.lead);

  const opening = pick(
    [
      `Die Mindestbestellmenge liegt bei ${moq} pro Modell und Farbe, Größen können innerhalb dieser Menge gemischt werden.`,
      `Die Untergrenze sind ${moq} pro Modell und Farbe, Größen lassen sich darin aufteilen.`,
      `Wir starten bei ${moq} pro Modell und Farbe, die Aufteilung nach Größe bleibt Ihnen überlassen.`,
      `${moq} pro Modell und Farbe ist der Einstieg, die Größensplittung liegt bei Ihnen.`,
      `Bestellungen beginnen bei ${moq} pro Modell und Farbe, Größen ohne Aufpreis gemischt.`,
      `Pro Modell und Farbe liegt das Minimum bei ${moq}; wie Sie es auf Größen verteilen, entscheiden Sie.`,
    ],
    "order-open",
  );

  const schedule = pick(
    [
      `Die Serienproduktion läuft ${lead} nach Mustergenehmigung; Wäschen und Stückfärbung kommen obendrauf, und der Termin wird vor Ihrer Zusage schriftlich bestätigt.`,
      `Nach freigegebenem Muster dauert der Serienlauf ${lead}; Stückfärbung und Waschprogramme kommen hinzu, die Daten werden vorher schriftlich fixiert.`,
      `Vom freigegebenen Muster bis zum Versand sind es ${lead} bei einem einfachen Lauf, länger wenn der Auftrag durch eine Wäscherei geht – der Kalender wird vor dem Zuschnitt auf Papier vereinbart.`,
      `Rechnen Sie mit ${lead} vom freigegebenen Muster bis zur fertigen Serie. Gewaschene und stückgefärbte Aufträge dauern länger, die Termine werden vor der Stoffbestellung festgehalten.`,
    ],
    "order-schedule",
  );

  const range = pick(
    [
      `Der Größenlauf ist ${sizeRun}, gradiert nach Ihrem Spezifikationsblatt statt nach einem Standardblock.`,
      `Die Größen laufen ${sizeRun}, gradiert auf Ihre Maße statt auf einen Lagerblock.`,
      `Der Block deckt ${sizeRun} ab, die Gradierung folgt Ihrem Spezifikationsblatt.`,
      `Größenlauf ${sizeRun}, pro Auftrag gradiert statt aus einem Standardblock gezogen.`,
      `Wir schneiden ${sizeRun} und gradieren gegen Ihr Spezifikationsblatt, nicht gegen einen Standardblock.`,
      `Verfügbar über ${sizeRun}, die Gradierung erfolgt nach Ihren Maßen.`,
    ],
    "order-range",
  );

  return `${opening} ${schedule} ${range}`;
}

function weightlessParagraph(product: Product, pick: PickFn): string {
  const noun = SUB_NOUN[product.sub] || NOUN[product.cat] || "Modell";
  /* The noun is set as a leading label and the sentences talk about "das Modell".
     Writing "für dieses ${noun}" would be right for T-Shirt and wrong for Hose,
     because German articles carry the gender of the noun they sit in front of. */
  return pick(
    [
      `${noun}: Ein festes Gewicht gibt es hier erst mit einer vereinbarten Referenz – zwei Webereien können denselben Stoff gleich benennen und trotzdem Ware liefern, die 40 g/m² auseinanderliegt. Senden Sie ein Muster oder ein Stück, das Sie bereits verkaufen, dann gleichen wir den Griff vor dem Angebot ab; am Modell zeigt sich der Unterschied zuerst an Saum und Schulter.`,
      `${noun}: Bewusst ohne Zahl. Der Stoff wird am Stück angeglichen, das Sie senden, weil dasselbe nominelle Gewicht zweier Lieferanten eine ganze Stufe auseinanderliegen kann – und der Griff das ist, was der Einkäufer tatsächlich bemerkt.`,
      `${noun}: Kalkuliert über ein Referenzstück statt über ein Standardgewicht, denn das Etikett einer Rolle sagt, was die Weberei vorhatte, nicht was angekommen ist. Senden Sie, was Sie verkaufen, dann wird der Stoff daran angeglichen.`,
      `${noun}: Das Gewicht folgt Ihrer Referenz. Derselbe nominelle Stoff zweier Webereien kann 40 g/m² auseinanderliegen, deshalb entscheidet das Muster über die Spezifikation und das Angebot folgt dem Muster.`,
      `${noun}: Kein festes Gewicht vor einer vereinbarten Referenz. Webereien etikettieren Stoff locker, und ein Unterschied, der auf Papier klein wirkt, zeigt sich sofort an Saum und Schulter.`,
      `${noun}: Der Stoff wird angeglichen, nicht vorgegeben. Senden Sie ein Stück, das Sie bereits verkaufen, oder ein Muster: Gewicht, Garnfeinheit und Ausrüstung werden daraus abgeleitet, bevor etwas kalkuliert wird.`,
    ],
    "weightless",
  );
}

export const DE_NARRATIVE: NarrativeLocale = {
  heading: "Stoff, Veredelung und Bestellung",

  build(product, pick) {
    const paragraphs: string[] = [];
    const weight = weightNumber(product.gsm);
    const noun = SUB_NOUN[product.sub] ?? NOUN[product.cat] ?? "Modell";
    const materialRaw = cleanValue(product.intro?.Material) ?? cleanValue(product.fabric) ?? "der Stoff";
    const material = deMaterial(materialRaw);

    if (weight) {
      const note = pick(WEIGHT_NOTES, "weight-note");
      paragraphs.push(`${weightParagraph(weight, noun, material)} ${note}`);
    } else {
      paragraphs.push(weightlessParagraph(product, pick));
    }

    const spec = specSentence(product, pick);
    if (spec) paragraphs.push(spec);

    const cut = cutParagraph(product, pick);
    if (cut) paragraphs.push(cut);

    paragraphs.push(craftParagraph(product, pick));
    paragraphs.push(orderParagraph(product, pick));

    return paragraphs;
  },
};
