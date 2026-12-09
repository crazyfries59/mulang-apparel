import type { SiteLocale } from "./locales";

/**
 * The three category shelves in German and Arabic.
 *
 * Not a translation of `lib/seo/category-archives.ts`. The English copy sells in
 * the vocabulary a US buyer uses ("styles", "MOQ", "per piece at the 50–99
 * band"); German buyers write "Modelle", "Mindestmenge" and "ab 50 Stück", and
 * quoting "MOQ" reads as a trading company rather than a factory. So each block
 * is written for its language rather than converted from English.
 *
 * The style counts (145 / 73 / 67) are the catalogue's real `top` tallies, the
 * same numbers the English archives print. If a style changes shelf, all three
 * languages have to change together — which is why the grid prints the count it
 * counted at request time, and only the title carries the figure.
 *
 * These pages exist because the language switcher pointed at
 * /de/products/t-shirts before German had such a route. The switcher now fails
 * loudly here rather than 404ing.
 */

export type ShelfSlug = "t-shirts" | "hoodies" | "pants";

export const SHELF_SLUGS: readonly ShelfSlug[] = ["t-shirts", "hoodies", "pants"];

export const isShelfSlug = (value: string): value is ShelfSlug =>
  (SHELF_SLUGS as readonly string[]).includes(value);

export type ShelfText = {
  /** Shelf name, used in the breadcrumb tail and in the sibling rail. */
  label: string;
  h1: string;
  title: string;
  description: string;
  /** One sentence above the grid — the catalogue opens on products, not prose. */
  lead: string;
  /** Paragraphs under the grid; part of the HTML a crawler reads. */
  body: string[];
  /** Sub-category chips. Omitted where the catalogue index cannot filter. */
  subs?: { label: string; sub: string }[];
};

export type ShelfUi = {
  eyebrow: string;
  home: string;
  products: string;
  /** Measure word printed after the count, e.g. "Modelle". */
  unit: string;
  moq: string;
  moqValue: string;
  leadTime: string;
  leadTimeValue: string;
  quote: string;
  allModels: string;
  aboutRange: string;
  otherShelves: string;
  catalogue: string;
};

export type ShelfCopy = { ui: ShelfUi; shelves: Record<ShelfSlug, ShelfText> };

const DE: ShelfCopy = {
  ui: {
    eyebrow: "Sortiment",
    home: "Start",
    products: "Produkte",
    unit: "Modelle",
    moq: "Mindestmenge",
    moqValue: "ab 50 Stück",
    leadTime: "Produktionszeit",
    leadTimeValue: "21–30 Tage",
    quote: "Angebot anfragen",
    allModels: "Alle Modelle ansehen",
    aboutRange: "Über diese Auswahl",
    otherShelves: "Weitere Kategorien",
    catalogue: "Zum gesamten Sortiment",
  },
  shelves: {
    "t-shirts": {
      label: "T-Shirts",
      h1: "T-Shirts zum Bedrucken und Besticken",
      title: "T-Shirts zum Bedrucken – 145 Modelle ab 50 Stück | Mulang Apparel",
      description:
        "145 T-Shirt-Modelle ab 50 Stück: Baumwolle von 160 bis 300 g/m², Oversized und Boxy, Polo, Langarm und Achselshirt. Siebdruck, Stickerei und Färbung im eigenen Haus.",
      lead:
        "145 Modelle, vom 160-g/m²-Sommershirt bis zum 300-g/m²-Boxy-Heavyweight: Kurzarm, Polo, Langarm und Achselshirt aus Baumwolle, Baumwoll-Polyester und Sorona-Mischungen.",
      body: [
        "Ändern lässt sich hier alles — Rumpfbreite, Schulterfall, Kragenrippe, Ärmellänge, Stichdichte am Saum. Zuerst wird das Stoffgewicht festgelegt, weil es entscheidet, wie das Shirt fällt, bevor irgendein Druck daraufkommt.",
        "Jedes Modell führt auf eine eigene Seite mit gemessener Spezifikation, Größenlauf, Mindestmenge und Produktionszeit. Die Preise gelten pro Stück in der Staffel von 50 bis 99 Stück.",
      ],
      subs: [
        { label: "Kurzarm", sub: "short-sleeve" },
        { label: "Polo", sub: "polo" },
        { label: "Langarm", sub: "long-sleeve" },
        { label: "Achselshirt", sub: "tank-top" },
      ],
    },
    hoodies: {
      label: "Hoodies",
      h1: "Hoodies und Sweatshirts zum Bedrucken",
      title: "Hoodies zum Bedrucken – 73 Modelle, 300–500 g/m² | Mulang Apparel",
      description:
        "73 Hoodie-Modelle ab 50 Stück: Fleece und French Terry von 300 bis 500 g/m², Pullover, Zip und Crewneck. Acid-Wash, Spray-Dye, Puff-Print und Stickerei im eigenen Haus.",
      lead:
        "73 Modelle von 300 g/m² leichtem Terry bis 500 g/m² Polar-Fleece — Pullover, Zip-Hoodie und Crewneck, angerautes Fleece und Loopback-Terry nebeneinander.",
      body: [
        "Das mittlere Band um 350 bis 400 g/m² ist das, was die meisten Private-Label-Programme bestellen: schwer genug, um eine boxy Form zu halten, leicht genug für den Herbst. Ab 450 g/m² steht das Stück vom Körper weg und wirkt als Statement.",
        "Stoff, Gewicht, Kapuzentiefe, Tasche, Kordel und Veredelung sind bei jedem Modell änderbar. Gewaschen und gefärbt wird nach dem Nähen, deshalb nimmt die Naht die Farbe ungleichmäßig auf — das ist Teil des Ergebnisses und kein Fehler.",
      ],
      subs: [
        { label: "Pullover-Hoodie", sub: "pullover-hoodie" },
        { label: "Zip-Hoodie", sub: "zip-up-hoodie" },
        { label: "Crewneck", sub: "crewneck-sweatshirt" },
      ],
    },
    pants: {
      label: "Sweathosen & Shorts",
      h1: "Sweathosen, Jogger und Shorts",
      title: "Sweathosen und Shorts – 67 Modelle, 240–450 g/m² | Mulang Apparel",
      description:
        "67 Hosenmodelle ab 50 Stück: Sweathosen, Jogger und Shorts aus Fleece und French Terry von 350 bis 450 g/m². Acid-Wash und Snow-Wash im eigenen Haus.",
      lead:
        "67 Modelle: 31 Sweathosen und Jogger, 30 Shorts und sechs Zuschnitte ohne Etikett — Fleece und French Terry von 240 g/m² bis 450 g/m².",
      body: [
        "350 bis 380 g/m² ist das Band, in dem ein gerades Bein sauber fällt, ohne in sich zusammenzufallen; ab 420 g/m² entstehen die weiten und boxy Silhouetten. Billige Sweathosen scheitern am Bund — jedes Modell hier hat ein Rippenbündchen mit echtem Gummikern und Baumwollkordel.",
        "Leibhöhe, Innenbeinlänge und Beinöffnung werden getrennt graduiert. Ein weites Bein heißt also nicht einfach eine größere Taille.",
      ],
      subs: [
        { label: "Sweathosen", sub: "sweatpants" },
        { label: "Shorts", sub: "shorts" },
      ],
    },
  },
};

const AR: ShelfCopy = {
  ui: {
    eyebrow: "التشكيلة",
    home: "الرئيسية",
    products: "المنتجات",
    unit: "موديلًا",
    moq: "الحد الأدنى",
    moqValue: "من 50 قطعة",
    leadTime: "مدة الإنتاج",
    leadTimeValue: "21–30 يومًا",
    quote: "اطلب عرض سعر",
    allModels: "عرض كل الموديلات",
    aboutRange: "عن هذه المجموعة",
    otherShelves: "فئات أخرى",
    catalogue: "إلى التشكيلة الكاملة",
  },
  shelves: {
    "t-shirts": {
      label: "تي شيرتات",
      h1: "تي شيرتات للطباعة والتطريز",
      title: "تي شيرتات للطباعة – 145 موديلًا من 50 قطعة | Mulang Apparel",
      description:
        "145 موديلًا من التي شيرتات من 50 قطعة: قطن من 160 إلى 300 gsm، وقصّات أوفرسايز وبوكسي، وبولو وأكمام طويلة وأكتاف مكشوفة. طباعة سلكية وتطريز وصباغة داخل مصنعنا.",
      lead:
        "145 موديلًا، من تي شيرت صيفي 160 gsm إلى بوكسي ثقيل 300 gsm: أكمام قصيرة وبولو وأكمام طويلة وأكتاف مكشوفة، من القطن ومزيج القطن والبوليستر والسورونا.",
      /* The Arabic catalogue index filters nothing, so this shelf carries no
         sub-category chips: a chip that lands on the unfiltered 331-style wall
         would promise a view the page cannot deliver. */
      body: [
        "كل شيء هنا قابل للتغيير: عرض الجسم، والكتف المنسدل، وياقة الرقبة، وطول الكم، وكثافة الغرزة عند الحاشية. وزن القماش هو أول ما يُحسم، لأنه يحدّد كيف تسقط القطعة قبل أن تُطبع عليها أي طباعة.",
        "كل موديل يؤدي إلى صفحة خاصة بمواصفاته المقيسة ونطاق مقاساته والحد الأدنى ومدة الإنتاج. الأسعار المعروضة للقطعة الواحدة في شريحة 50 إلى 99 قطعة.",
      ],
    },
    hoodies: {
      label: "هوديز",
      h1: "هوديز وسويت شيرتات للطباعة",
      title: "هوديز للطباعة – 73 موديلًا، 300–500 gsm | Mulang Apparel",
      description:
        "73 موديلًا من الهوديز من 50 قطعة: فليس وفرنش تيري من 300 إلى 500 gsm، بولوفر وزيب وكرو نيك. غسيل أسيدي وصباغة رشّ وطباعة منفوخة وتطريز داخل مصنعنا.",
      lead:
        "73 موديلًا من تربك خفيف 300 gsm إلى فليس قطبي 500 gsm — بولوفر وزيب وكرو نيك، والفليس المصقول والتربك العادي جنبًا إلى جنب.",
      body: [
        "النطاق الأوسط حول 350 إلى 400 gsm هو ما تطلبه معظم برامج العلامات الخاصة: ثقيل بما يكفي ليحفظ شكل البوكسي، وخفيف بما يكفي للخريف. وفوق 450 gsm تبتعد القطعة عن الجسم وتصبح قطعة تصريح.",
        "القماش والوزن وعمق الكابا والجيب والحبل والتشطيب كلها قابلة للتغيير في كل موديل. والغسيل والصباغة يجريان بعد الخياطة، ولذلك تأخذ الحاشية اللون بتفاوت — وهذا جزء من النتيجة لا عيب فيها.",
      ],
    },
    pants: {
      label: "بناطيل وشورتات",
      h1: "بناطيل رياضية وجوجر وشورتات",
      title: "بناطيل رياضية وشورتات – 67 موديلًا، 240–450 gsm | Mulang Apparel",
      description:
        "67 موديلًا من البناطيل من 50 قطعة: بناطيل رياضية وجوجر وشورتات من فليس وفرنش تيري بوزن 350 إلى 450 gsm. غسيل أسيدي وسنو واش داخل مصنعنا.",
      lead:
        "67 موديلًا: 31 بنطالًا رياضيًا وجوجر، و30 شورتًا، وست قصّات بدون علامة — فليس وفرنش تري من 240 gsm حتى 450 gsm.",
      body: [
        "النطاق من 350 إلى 380 gsm هو الذي يحفظ استقامة الساق دون أن تنهار؛ ومن 420 gsm تُبنى القصّات الواسعة والبوكسي. والبناطيل الرخيصة تنهار عند الحزام، لذلك كل موديل هنا بحزام مضلع بقلب مطاطي حقيقي وحبل قطني.",
        "ارتفاع الحزام وطول الساق وفتحة القدم تُدرَّج كل واحدة على حدة، فالساق الواسعة ليست مجرد خصر أكبر.",
      ],
    },
  },
};

const COPY: Record<Exclude<SiteLocale, "en">, ShelfCopy> = { de: DE, ar: AR };

export const shelfCopy = (locale: Exclude<SiteLocale, "en">): ShelfCopy => COPY[locale];

export const shelfText = (locale: Exclude<SiteLocale, "en">, slug: ShelfSlug): ShelfText =>
  COPY[locale].shelves[slug];

/** The shelf's own path under a language prefix, e.g. /de/products/hoodies. */
export const shelfPath = (locale: SiteLocale, slug: ShelfSlug): string =>
  locale === "en" ? `/products/${slug}` : `/${locale}/products/${slug}`;
