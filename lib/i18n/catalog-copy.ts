import type { SiteLocale } from "./locales";

/**
 * The catalogue UI copy in German and Arabic.
 *
 * This translates the *frame* around the product grid — the category sidebar,
 * the "filter by specs" panel, the search box and the page header — the way the
 * reference site does. The style names themselves ("Oversized Cotton 275G Wash
 * Boxy Fit T-Shirt") are deliberately left in English: they are the search term
 * a buyer types when matching a piece they already have, so translating them
 * would lose search matches for no B2B benefit. See the comment in the German
 * product detail page for the same decision.
 *
 * The spec option values below cover everything lib/products/specs.ts can emit
 * (its PRIORITY table plus the Hongyu attributes that fall through), so a value
 * the catalogue actually holds never renders untranslated. Unknown values fall
 * back to the English string, which is safe but never the intended path.
 */

export type CatalogUi = {
  /** Eyebrow above the h1, e.g. "What We Make". */
  eyebrow: string;
  /** The h1 on the catalogue index. */
  title: string;
  /** "X styles across Y categories" intro. Filled from live counts. */
  intro: (styles: number, categories: number) => string;
  /** Section heading for the landing-page chips. */
  browseLandings: string;

  /** CategorySidebar */
  categories: string;
  allProducts: string;

  /** SpecFilterPanel */
  filterBySpecs: string;
  active: string;
  clear: string;
  all: string;

  /** ProductsView grid chrome */
  productsUnit: string;
  searchPlaceholder: string;
  searchAria: string;
  clearSearchAria: string;
  noResults: string;
  clearFilters: string;

  /** Field labels for the seven spec dimensions. */
  fields: Record<"fit" | "composition" | "fabric" | "weight" | "look" | "for" | "occasion", string>;

  /** CatalogueLinks (the server-rendered link block under the grid). */
  browseByCategory: string;
  browseIntro: (styles: number, categories: number) => string;
  manufacturingGuides: string;
  headwear: string;
  headwearTitle: string;
  headwearBody: string;
  headwearLink: string;
  headwearStrip: string;
  headwearStripLink: string;
  allStyles: string;
  allStylesCount: (n: number) => string;
  allStylesIntro: string;
  moreStyles: string;
};

export type CatalogCopy = {
  ui: CatalogUi;
  /** Translated category labels, keyed by category slug. */
  categories: Record<string, string>;
  /** Translated sub-category labels, keyed by sub slug. */
  subs: Record<string, string>;
  /** Translated spec option values, keyed by the English value. */
  specs: Record<string, string>;
  /** Translated landing-page chip labels, keyed by the landing path. */
  landings: Record<string, string>;
};

const DE: CatalogCopy = {
  ui: {
    eyebrow: "Was wir fertigen",
    title: "Produkte",
    intro: (styles, categories) =>
      `${styles} individualisierbare Modelle in ${categories} Kategorien. Jedes Modell kann blank geliefert, mit Ihrem Logo versehen oder in Ihrem eigenen Schnitt und Stoff neu aufgelegt werden.`,
    browseLandings: "Fertigung nach Kategorie",

    categories: "Kategorien",
    allProducts: "Alle Produkte",

    filterBySpecs: "Nach Spezifikationen filtern",
    active: "aktiv",
    clear: "Zurücksetzen",
    all: "Alle",

    productsUnit: "Produkte",
    searchPlaceholder: "Modellnr. oder Name…",
    searchAria: "Produkte nach Modellnummer oder Name suchen",
    clearSearchAria: "Suche leeren",
    noResults: "Keine Produkte gefunden.",
    clearFilters: "Filter zurücksetzen",

    fields: {
      fit: "Passform",
      composition: "Zusammensetzung",
      fabric: "Stoff",
      weight: "Gewicht",
      look: "Look",
      for: "Für",
      occasion: "Anlass",
    },

    browseByCategory: "Nach Kategorie stöbern",
    browseIntro: (styles, categories) =>
      `${styles} individualisierbare Modelle in ${categories} Kategorien. Wählen Sie ein Regal oder gehen Sie direkt zur Fertigungsseite der Kategorie, die Sie beziehen.`,
    manufacturingGuides: "Fertigungsratgeber",
    headwear: "Kopfbedeckungen",
    headwearTitle: "Caps, Snapbacks, Bucket Hats und Beanies nach Maß",
    headwearBody:
      "Vier Kopfbedeckungs-Blocks ab 100 Stück, mit 3D-Puff-Stickerei, Applikations-Patches, Flachstickerei und Strass am Umschlag.",
    headwearLink: "Cap- und Mützen-Fertigung ansehen",
    headwearStrip: "Kopfbedeckungen aus der Kollektion",
    headwearStripLink: "Cap-Fertigung nach Maß",
    allStyles: "Alle Modelle",
    allStylesCount: (n) => `${n} Modelle`,
    allStylesIntro:
      "Jedes Modell der Kollektion, nach Kategorie gruppiert. Jeder Link öffnet die Modellseite mit Stoffgewicht, Größenlauf, Mindestmenge und Produktionszeit.",
    moreStyles: "Weitere Modelle",
  },
  categories: {
    "t-shirts": "T-Shirts",
    pants: "Hosen",
    hoodies: "Hoodies",
    baby: "Baby",
    "kids-wear": "Kinderbekleidung",
    "fishing-shirt": "Angelhemden",
    denim: "Denim",
    accessories: "Accessoires",
    sleepwear: "Nachtwäsche",
    shirt: "Hemden",
    swimwear: "Bademode",
    dresses: "Kleider",
    jersey: "Jersey",
    sweater: "Pullover",
  },
  subs: {
    "short-sleeve": "Kurzarm",
    polo: "Polo",
    "long-sleeve": "Langarm",
    "tank-top": "Achselshirt",
    shorts: "Shorts",
    sweatpants: "Sweathosen",
    "pullover-hoodie": "Pullover-Hoodie",
    "zip-up-hoodie": "Zip-Hoodie",
    "crewneck-sweatshirt": "Crewneck",
  },
  landings: {
    "/t-shirt-manufacturer": "T-Shirt-Fertigung",
    "/custom-hoodie-manufacturer": "Hoodie-Fertigung",
    "/custom-pants-manufacturer": "Hosen-Fertigung",
    "/custom-caps-manufacturer": "Cap-Fertigung",
  },
  specs: {
    Oversized: "Oversized",
    Regular: "Regular",
    Boxy: "Boxy",
    Slim: "Slim",
    Crop: "Cropped",
    Raglan: "Raglan",
    "100% Cotton": "100 % Baumwolle",
    "Cotton & Polyester": "Baumwolle & Polyester",
    "Cotton & Spandex": "Baumwolle & Elasthan",
    Polyester: "Polyester",
    Nylon: "Nylon",
    "Cotton & Sorona": "Baumwolle & Sorona",
    Modal: "Modal",
    Terry: "Terry",
    Spandex: "Elasthan",
    Bamboo: "Bambus",
    Lyocell: "Lyocell",
    "French Terry": "French Terry",
    Fleece: "Fleece",
    Jersey: "Jersey",
    Pique: "Piqué",
    Denim: "Denim",
    Waffle: "Waffel",
    Mesh: "Mesh",
    Canvas: "Canvas",
    "Up to 180 GSM": "bis 180 g/m²",
    "180-250 GSM": "180–250 g/m²",
    "250-350 GSM": "250–350 g/m²",
    "350+ GSM": "350+ g/m²",
    Solid: "Uni",
    Washed: "Gewaschen",
    "Color Block": "Color Block",
    Print: "Print",
    Unisex: "Unisex",
    Men: "Herren",
    Women: "Damen",
    Kids: "Kinder",
    Baby: "Baby",
    Streetwear: "Streetwear",
    "Sports & Gym": "Sport & Gym",
    Casual: "Casual",
    Outdoor: "Outdoor",
    Y2K: "Y2K",
    "Beach & Swim": "Strand & Schwimmen",
    Loungewear: "Loungewear",
    Workwear: "Workwear",
  },
};

const AR: CatalogCopy = {
  ui: {
    eyebrow: "ما نصنعه",
    title: "المنتجات",
    intro: (styles, categories) =>
      `${styles} موديلًا جاهزًا للتخصيص عبر ${categories} فئات. يمكن شحن كل موديل بدون طباعة، أو بشعارك، أو بقصّته وقماشه الخاصين.`,
    browseLandings: "التصنيع حسب الفئة",

    categories: "التصنيفات",
    allProducts: "كل المنتجات",

    filterBySpecs: "تصفية حسب المواصفات",
    active: "نشط",
    clear: "مسح",
    all: "الكل",

    productsUnit: "منتج",
    searchPlaceholder: "رقم الموديل أو الاسم…",
    searchAria: "ابحث في المنتجات برقم الموديل أو الاسم",
    clearSearchAria: "مسح البحث",
    noResults: "لم يتم العثور على منتجات.",
    clearFilters: "مسح عوامل التصفية",

    fields: {
      fit: "القصّة",
      composition: "التركيبة",
      fabric: "القماش",
      weight: "الوزن",
      look: "المظهر",
      for: "لـ",
      occasion: "المناسبة",
    },

    browseByCategory: "تصفّح حسب الفئة",
    browseIntro: (styles, categories) =>
      `${styles} موديلًا جاهزًا للتخصيص عبر ${categories} فئات. اختر فئة، أو انتقل مباشرة إلى صفحة التصنيع للفئة التي تورّدها.`,
    manufacturingGuides: "أدلة التصنيع",
    headwear: "أغطية الرأس",
    headwearTitle: "كابات وسناب باك وقبعات دلو وبينيهات حسب الطلب",
    headwearBody:
      "أربع كتل لأغطية الرأس من 100 قطعة، مع تطريز بارز ثلاثي الأبعاد ورقع مطرّزة وتطريز مسطّح وترصيع بالكريستال على الحافة.",
    headwearLink: "عرض تصنيع الكابات والقبعات",
    headwearStrip: "أغطية رأس من التشكيلة",
    headwearStripLink: "تصنيع الكابات حسب الطلب",
    allStyles: "كل الموديلات",
    allStylesCount: (n) => `${n} موديلًا`,
    allStylesIntro:
      "كل موديل في التشكيلة، مجمّعًا حسب الفئة. كل رابط يفتح صفحة الموديل بوزن القماش ونطاق المقاسات والحد الأدنى ومدة الإنتاج.",
    moreStyles: "موديلات أخرى",
  },
  categories: {
    "t-shirts": "تي شيرتات",
    pants: "بناطيل",
    hoodies: "هوديز",
    baby: "أطفال رضّع",
    "kids-wear": "ملابس أطفال",
    "fishing-shirt": "قمصان صيد",
    denim: "دينم",
    accessories: "إكسسوارات",
    sleepwear: "ملابس نوم",
    shirt: "قمصان",
    swimwear: "ملابس سباحة",
    dresses: "فساتين",
    jersey: "جيرسي",
    sweater: "كنزات",
  },
  subs: {
    "short-sleeve": "أكمام قصيرة",
    polo: "بولو",
    "long-sleeve": "أكمام طويلة",
    "tank-top": "أكتاف مكشوفة",
    shorts: "شورتات",
    sweatpants: "بناطيل رياضية",
    "pullover-hoodie": "هودي بولوفر",
    "zip-up-hoodie": "هودي بسحّاب",
    "crewneck-sweatshirt": "كرو نيك",
  },
  landings: {
    "/t-shirt-manufacturer": "تصنيع التي شيرت",
    "/custom-hoodie-manufacturer": "تصنيع الهودي",
  },
  specs: {
    Oversized: "أوفرسايز",
    Regular: "عادي",
    Boxy: "بوكسي",
    Slim: "ضيّق",
    Crop: "مقصّر",
    Raglan: "راجلان",
    "100% Cotton": "قطن 100%",
    "Cotton & Polyester": "قطن وبوليستر",
    "Cotton & Spandex": "قطن وسباندكس",
    Polyester: "بوليستر",
    Nylon: "نايلون",
    "Cotton & Sorona": "قطن وسورونا",
    Modal: "مودال",
    Terry: "تيري",
    Spandex: "سباندكس",
    Bamboo: "خيزران",
    Lyocell: "لايوسل",
    "French Terry": "فرنش تيري",
    Fleece: "فليس",
    Jersey: "جيرسي",
    Pique: "بيكيه",
    Denim: "دينم",
    Waffle: "وافل",
    Mesh: "مشبّك",
    Canvas: "كانفاس",
    "Up to 180 GSM": "حتى 180 gsm",
    "180-250 GSM": "180–250 gsm",
    "250-350 GSM": "250–350 gsm",
    "350+ GSM": "350+ gsm",
    Solid: "سادة",
    Washed: "مغسول",
    "Color Block": "تدرّج ألوان",
    Print: "مطبوع",
    Unisex: "للجنسين",
    Men: "رجالي",
    Women: "نسائي",
    Kids: "أطفال",
    Baby: "رضّع",
    Streetwear: "ستريت وير",
    "Sports & Gym": "رياضة وجيم",
    Casual: "كاجوال",
    Outdoor: "خارجي",
    Y2K: "Y2K",
    "Beach & Swim": "شاطئ وسباحة",
    Loungewear: "ملابس منزلية",
    Workwear: "ملابس عمل",
  },
};

const COPY: Record<Exclude<SiteLocale, "en">, CatalogCopy> = { de: DE, ar: AR };

export const catalogCopy = (locale: SiteLocale): CatalogCopy | null =>
  locale === "en" ? null : COPY[locale];

/** Translate a category label for a locale; falls back to English. */
export const categoryLabel = (locale: SiteLocale, slug: string, english: string): string =>
  catalogCopy(locale)?.categories[slug] ?? english;

/** Translate a sub-category label for a locale; falls back to English. */
export const subLabel = (locale: SiteLocale, slug: string, english: string): string =>
  catalogCopy(locale)?.subs[slug] ?? english;

/** Translate a spec option value for a locale; falls back to the English string. */
export const specValue = (locale: SiteLocale, value: string): string =>
  catalogCopy(locale)?.specs[value] ?? value;

/** Translate a landing-page chip label; falls back to the English keyword. */
export const landingLabel = (locale: SiteLocale, path: string, english: string): string =>
  catalogCopy(locale)?.landings[path] ?? english;
