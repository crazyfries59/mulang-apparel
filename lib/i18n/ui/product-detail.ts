/**
 * Interface strings for the product detail page.
 *
 * Kept apart from the product data: the record (name, weight, material, MOQ) is
 * the same in every language and comes from the catalogue, while these are the
 * labels around it. A German page showing "Available Sizes" above a German size
 * run is the single clearest signal that a site was machine-translated, so the
 * labels travel with the locale.
 */
import type { SiteLocale } from "@/lib/i18n/locales";

export type ProductDetailUi = {
  home: string;
  products: string;
  stylePrefix: string;
  introduction: string;
  priceNote: string;
  perPiece: string;
  weight: string;
  moq: string;
  lead: string;
  producePrompt: string;
  produceTail: string;
  manufacturerSuffix: string;
  inquiryNow: string;
  requestSample: string;
  whatsapp: string;
  whatsappMessage: (productName: string) => string;
  bannerSubtitle: string;
  sizeInformation: string;
  sku: string;
  thickness: string;
  fabric: string;
  availableSizes: string;
  customSizing: string;
  washingInstructions: string;
  washCold: string;
  noBleach: string;
  tumbleLow: string;
  warmIron: string;
  measurementNote: string;
  sizeChart: string;
  unitNote: string;
  size: string;
  customProcess: string;
  steps: { n: string; t: string; d: string }[];
  capabilities: string[];
  productDetail: string;
  frontAndBack: string;
  front: string;
  back: string;
  printing: string;
  moreIn: (category: string) => string;
  introLabels: {
    feature: string;
    size: string;
    material: string;
    weight: string;
    blank: string;
    logo: string;
    clothing: string;
  };
  introValues: {
    blank: (moq: string) => string;
    logo: (moq: string) => string;
    clothing: string;
  };
};

const EN: ProductDetailUi = {
  home: "Home",
  products: "Products",
  stylePrefix: "Style",
  introduction: "Introduction",
  priceNote: "Price is for blank items only and does not include shipping.",
  perPiece: "/ pc",
  weight: "Weight",
  moq: "MOQ",
  lead: "Lead",
  producePrompt: "Looking to produce your own?",
  produceTail: "— low MOQ, full OEM / ODM.",
  manufacturerSuffix: "manufacturer",
  inquiryNow: "Inquiry Now",
  requestSample: "Request Sample",
  whatsapp: "WhatsApp",
  whatsappMessage: (name) => `Hi! I'm interested in ${name}. Can you send more details?`,
  bannerSubtitle: "Custom Clothing Manufacturer · Guangzhou, China",
  sizeInformation: "Size Information",
  sku: "SKU",
  thickness: "Thickness",
  fabric: "Fabric",
  availableSizes: "Available Sizes",
  customSizing: "Custom sizing to your spec — adult & kids.",
  washingInstructions: "Washing Instructions",
  washCold: "Machine wash cold",
  noBleach: "Do not bleach",
  tumbleLow: "Tumble dry low",
  warmIron: "Warm iron if needed",
  measurementNote:
    "Manual measurements may vary by 1–3 cm. Detailed size chart (length / bust / shoulder / sleeve) is provided with your quotation.",
  sizeChart: "Size Chart",
  unitNote: "Unit: cm · indicative — exact spec confirmed with your quotation",
  size: "Size",
  customProcess: "Custom Process",
  steps: [
    { n: "STEP 1", t: "Select color & size", d: "Choose from our stock colors and the size run you need." },
    { n: "STEP 2", t: "Provide artwork or logo", d: "Send your design, logo or tech pack — we advise on the best method." },
    { n: "STEP 3", t: "Confirm sample & produce", d: "Approve a pre-production sample, then we manufacture your order." },
  ],
  capabilities: [
    "Private Label",
    "Heat Transfer Print",
    "Digital Print",
    "Rhinestones",
    "Flocking",
    "Embroidery",
    "3D Embroidery",
  ],
  productDetail: "Product Detail",
  frontAndBack: "Front and Back Display",
  front: "Front",
  back: "Back",
  printing: "Printing",
  moreIn: (category) => `More in ${category}`,
  introLabels: {
    feature: "Feature",
    size: "Size",
    material: "Material",
    weight: "Weight",
    blank: "Blank",
    logo: "Logo customization",
    clothing: "Clothing customize",
  },
  introValues: {
    blank: (moq) => `MOQ ${moq} mix style, color and sizes.`,
    logo: (moq) => `MOQ ${moq}, change private label, printing logo.`,
    clothing: "MOQ 100 pcs per style per color (4 sizes). Full cut & sew to your spec.",
  },
};

const DE: ProductDetailUi = {
  home: "Startseite",
  products: "Produkte",
  stylePrefix: "Modell",
  introduction: "Überblick",
  priceNote: "Der Preis gilt für Rohware ohne Versandkosten.",
  perPiece: "/ Stück",
  weight: "Gewicht",
  moq: "Mindestmenge",
  lead: "Lieferzeit",
  producePrompt: "Sie möchten selbst produzieren?",
  produceTail: "— kleine Mindestmengen, komplettes OEM / ODM.",
  manufacturerSuffix: "Hersteller",
  inquiryNow: "Jetzt anfragen",
  requestSample: "Muster anfordern",
  whatsapp: "WhatsApp",
  whatsappMessage: (name) => `Hallo! Ich interessiere mich für ${name}. Können Sie mir weitere Details senden?`,
  bannerSubtitle: "Auftragsfertigung für Bekleidung · Guangzhou, China",
  sizeInformation: "Größen und Maße",
  sku: "Artikelnummer",
  thickness: "Stoffgewicht",
  fabric: "Material",
  availableSizes: "Verfügbare Größen",
  customSizing: "Maßanfertigung nach Ihrer Vorgabe – für Erwachsene und Kinder.",
  washingInstructions: "Pflegehinweise",
  washCold: "Maschinenwäsche kalt",
  noBleach: "Nicht bleichen",
  tumbleLow: "Trockner bei niedriger Temperatur",
  warmIron: "Bei Bedarf warm bügeln",
  measurementNote:
    "Handmaße können um 1–3 cm abweichen. Die ausführliche Maßtabelle (Länge / Brust / Schulter / Ärmel) erhalten Sie mit dem Angebot.",
  sizeChart: "Maßtabelle",
  unitNote: "Einheit: cm · Richtwerte – exakte Maße werden mit dem Angebot bestätigt",
  size: "Größe",
  customProcess: "Ablauf",
  steps: [
    { n: "SCHRITT 1", t: "Farbe und Größe wählen", d: "Wählen Sie aus unseren Lagerfarben und dem benötigten Größenlauf." },
    { n: "SCHRITT 2", t: "Design oder Logo senden", d: "Senden Sie Design, Logo oder Tech Pack – wir beraten zur passenden Technik." },
    { n: "SCHRITT 3", t: "Muster bestätigen und fertigen", d: "Nach Freigabe des Vorproduktionsmusters produzieren wir Ihre Bestellung." },
  ],
  capabilities: [
    "Private Label",
    "Transferdruck",
    "Digitaldruck",
    "Strass",
    "Flockdruck",
    "Stickerei",
    "3D-Stickerei",
  ],
  productDetail: "Produktdetails",
  frontAndBack: "Vorder- und Rückseite",
  front: "Vorne",
  back: "Hinten",
  printing: "Druck",
  moreIn: (category) => `Mehr aus ${category}`,
  introLabels: {
    feature: "Merkmal",
    size: "Größe",
    material: "Material",
    weight: "Gewicht",
    blank: "Rohware",
    logo: "Logo-Anpassung",
    clothing: "Konfektion",
  },
  introValues: {
    blank: (moq) => `Mindestmenge ${moq}, Modell, Farbe und Größen mischbar.`,
    logo: (moq) => `Mindestmenge ${moq}, eigenes Label und Logodruck möglich.`,
    clothing: "Mindestmenge 100 Stück pro Modell und Farbe (4 Größen). Komplettes Cut-and-Sew nach Ihrer Vorgabe.",
  },
};

/**
 * Arabic has no product page yet, so it points at the English labels rather than
 * at an empty object — a missing locale must never render a page of blank labels.
 * Replace the `ar` value when the Arabic product page ships.
 */

/* "50 pcs" reads as English on an Arabic page; the number stays, the unit does not. */
const arUnit = (value: string) => value.replace(/\s*pcs?\b/gi, " قطعة").replace(/\s*days?\b/gi, " يومًا");

const AR: ProductDetailUi = {
  home: "الرئيسية",
  products: "المنتجات",
  stylePrefix: "موديل",
  introduction: "نظرة عامة",
  priceNote: "السعر للقطعة السادة فقط ولا يشمل الشحن.",
  perPiece: "/ قطعة",
  weight: "الوزن",
  moq: "الحد الأدنى",
  lead: "مدة الإنتاج",
  producePrompt: "هل تريد الإنتاج لعلامتك؟",
  produceTail: "— كميات صغيرة، وتصنيع كامل OEM / ODM.",
  manufacturerSuffix: "مصنع",
  inquiryNow: "اطلب عرض سعر",
  requestSample: "اطلب عيّنة",
  whatsapp: "واتساب",
  whatsappMessage: (name) => `مرحبًا! أنا مهتم بـ ${name}. هل يمكنكم إرسال تفاصيل أكثر؟`,
  bannerSubtitle: "تصنيع ملابس حسب الطلب · قوانغتشو، الصين",
  sizeInformation: "المقاسات والمواصفات",
  sku: "رقم الموديل",
  thickness: "وزن القماش",
  fabric: "الخامة",
  availableSizes: "المقاسات المتاحة",
  customSizing: "مقاسات حسب مواصفاتك — للبالغين والأطفال.",
  washingInstructions: "تعليمات العناية",
  washCold: "غسيل آلي بماء بارد",
  noBleach: "لا تستخدم المبيّض",
  tumbleLow: "تجفيف بحرارة منخفضة",
  warmIron: "كيّ دافئ عند الحاجة",
  measurementNote:
    "قد تختلف المقاسات اليدوية بمقدار 1–3 سم. جدول المقاسات التفصيلي (الطول / الصدر / الكتف / الكم) يُرسل مع عرض السعر.",
  sizeChart: "جدول المقاسات",
  unitNote: "الوحدة: سم · إرشادية — المواصفة الدقيقة تُعتمد مع عرض السعر",
  size: "المقاس",
  customProcess: "خطوات الطلب",
  steps: [
    { n: "الخطوة 1", t: "اختيار اللون والمقاس", d: "اختر من ألوان المخزون ونطاق المقاسات الذي تحتاجه." },
    { n: "الخطوة 2", t: "إرسال التصميم أو الشعار", d: "أرسل تصميمك أو شعارك أو ملفك الفني — ونرشّح التقنية الأنسب." },
    { n: "الخطوة 3", t: "اعتماد العيّنة والإنتاج", d: "بعد اعتماد عيّنة ما قبل الإنتاج نبدأ تصنيع طلبك." },
  ],
  capabilities: [
    "علامة خاصة",
    "طباعة حرارية",
    "طباعة رقمية",
    "حجر الراين",
    "طباعة فلك",
    "تطريز",
    "تطريز ثلاثي الأبعاد",
  ],
  productDetail: "تفاصيل المنتج",
  frontAndBack: "الأمام والخلف",
  front: "الأمام",
  back: "الخلف",
  printing: "طباعة",
  moreIn: (category) => `المزيد من ${category}`,
  introLabels: {
    feature: "الميزة",
    size: "المقاس",
    material: "الخامة",
    weight: "الوزن",
    blank: "سادة",
    logo: "تخصيص الشعار",
    clothing: "تخصيص القطعة",
  },
  introValues: {
    blank: (moq) => `الحد الأدنى ${arUnit(moq)}، مع إمكانية خلط الموديل واللون والمقاسات.`,
    logo: (moq) => `الحد الأدنى ${arUnit(moq)}، مع تغيير الملصق الخاص وطباعة الشعار.`,
    clothing: "الحد الأدنى 100 قطعة لكل موديل ولكل لون (4 مقاسات). قصّ وخياطة كامل حسب مواصفاتك.",
  },
};

export const PRODUCT_DETAIL_UI: Record<SiteLocale, ProductDetailUi> = {
  en: EN,
  de: DE,
  ar: AR,
};
