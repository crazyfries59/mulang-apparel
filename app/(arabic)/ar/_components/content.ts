import type { Metadata } from "next";
import { APPAREL_ORDER_TERMS as terms } from "@/lib/content/apparel-order-terms";
import { ARABIC_PATHS, pilotAlternates, type PilotEnglishPath } from "@/lib/i18n/pilot-routes";
import { isLandingPath, landingAlternates } from "@/lib/i18n/landing-pages";

type Picture = { src: string; alt: string };
type ArabicLink = { path: PilotEnglishPath; label: string };
type Block = {
  title: string;
  body: string;
  image?: Picture;
  facts?: { label: string; value: string }[];
  link?: ArabicLink;
};

type ArabicMetadata = { path: PilotEnglishPath; title: string; description: string };
export type ArabicLandingCopy = ArabicMetadata & {
  category: string;
  heading: string;
  lead: string;
  image: Picture;
  action?: string;
  section: string;
  blocks: Block[];
  showcase?: { styles: (Picture & { name: string; code: string })[]; catalogue: string };
  faqTitle?: string;
  faq: Pick<Block, "title" | "body">[];
  related: ArabicLink[];
};

const STREETWEAR_IMAGE = {
  src: "/products/t-shirts/s1708-thick-oversized-fashion-streetwear-t-shirt-305gsm/img-2.jpg",
  alt: "تي شيرتات بقصّة واسعة بألوان مختلفة على رف الملابس",
};

const HOODIE_IMAGE = {
  src: "/products/hoodies/2531-thick-terry-450gsm-vintage-wash-distressed-hoodie/img-1.jpg",
  alt: "هودي من قماش تيري بتشطيب مغسول معتّق",
};

const TEE_IMAGE = {
  src: "/products/t-shirts/339-heavy-425-gsm-16s-100-cotton-oversized-t-shirt/img-1.jpg",
  alt: "تي شيرت قطني ثقيل بقصّة واسعة",
};

const TEES = { path: "/t-shirt-manufacturer", label: "تصنيع التي شيرتات" } as const;
const HOODIE_LINK = { path: "/custom-hoodie-manufacturer", label: "تصنيع الهوديز" } as const;
const STREETWEAR_LINK = { path: "/custom-streetwear-manufacturer", label: "تصنيع أزياء الشارع" } as const;
const LABELS = { path: "/labels-tags-packaging", label: "الملصقات والتغليف" } as const;
const SHIPPING = { path: "/global-shipping", label: "الشحن الدولي" } as const;
const OPTIONS_MOQ = `تبدأ إضافة الشعار إلى موديل جاهز من ${terms.logo.minimum} قطعة. ويبدأ القصّ والخياطة حسب التصميم من ${terms.cutAndSew.minimum} قطعة لكل موديل ولكل لون.`;

export const HOME: ArabicLandingCopy = {
  path: "/",
  title: "مصنع ملابس حسب الطلب في الصين | Mulang Apparel",
  description: "تصنيع أزياء الشارع والهوديز والتي شيرتات للعلامات التجارية. اطلب عينة وعرض سعر للإنتاج والشحن إلى دبي والإمارات.",
  category: "تصنيع الملابس للعلامات التجارية",
  heading: "مصنع ملابس حسب الطلب لعلامتك التجارية",
  lead: "نصنّع أزياء الشارع والهوديز والتي شيرتات في قوانغتشو، الصين. اختر موديلًا جاهزًا وأضف شعارك، أو أرسل تصميمك لتطوير القصّة والخامة واعتماد العينة قبل الإنتاج.",
  image: STREETWEAR_IMAGE,
  section: "ماذا نصنّع لعلامتك؟",
  blocks: [
    { title: "تي شيرتات حسب الطلب", body: "قصّات واسعة ومربّعة، وأقمشة قطنية خفيفة وثقيلة، مع خيارات للطباعة والتطريز والملصقات الخاصة بعلامتك.", image: TEE_IMAGE, link: TEES },
    { title: "هوديز حسب الطلب", body: "اختر قماش تيري أو بطانة وبرية، وخصّص القصّة والأساور والقبّعة والتشطيب بما يناسب مجموعتك.", image: HOODIE_IMAGE, link: HOODIE_LINK },
    { title: "مجموعات أزياء الشارع", body: "نسّق التي شيرتات والهوديز والأطقم من ملف المواصفات الفنية، وراجع القصّة والخامة والتشطيب في العينة.", image: STREETWEAR_IMAGE, link: STREETWEAR_LINK },
  ],
  faq: [
    { title: "هل أستطيع طلب عينة واحدة؟", body: "نعم. شارك الموديل أو التصميم والخامة المطلوبة لنؤكد سعر العينة والمدة قبل البدء." },
    { title: "كيف أضيف الملصقات والتغليف لعلامتي؟", body: "أرسل شعارك ومواصفات ملصقات الرقبة وبطاقات التعليق والتغليف. تظهر كميات الملصقات وأسعارها في صفحة الملصقات والتغليف." },
    { title: "كيف أحصل على عرض شحن إلى دبي أو الرياض؟", body: "أرسل نوع القطع والكمية ومدينة التسليم. نؤكد طريقة الشحن والتكلفة وما يشمله العرض حسب تفاصيل الطلب." },
  ],
  related: [LABELS, SHIPPING],
};

export const STREETWEAR: ArabicLandingCopy = {
  path: "/custom-streetwear-manufacturer",
  title: "مصنع أزياء الشارع حسب الطلب في الصين | Mulang Apparel",
  description: "تصنيع أزياء الشارع للعلامات التجارية، من التي شيرتات الواسعة إلى الهوديز الثقيلة. اختر القصّة والخامة والطباعة أو التطريز.",
  category: "أزياء الشارع للعلامات التجارية",
  heading: "تصنيع أزياء الشارع حسب الطلب",
  lead: "طوّر مجموعتك من التي شيرتات الواسعة والهوديز الثقيلة والأطقم. نبدأ من موديل جاهز أو من تصميمك، ثم نضبط القصّة والخامة وموضع الشعار في العينة قبل إنتاج الكمية.",
  image: STREETWEAR_IMAGE,
  section: "ما الذي يمكنك تخصيصه؟",
  blocks: [
    { title: "القصّة والمقاسات", body: "حدّد طول القطعة وعرضها وموضع الكتف. أرسل جدول المقاسات أو قطعة مرجعية لنراجع القصّة على المقاسات المطلوبة." },
    { title: "الخامة والتشطيب", body: "اختر ملمس القماش ووزنه وفق الموسم والقصّة. عند طلب صباغة القطعة أو الغسيل المعتّق، راجع لون العينة وقياساتها بعد التشطيب." },
    { title: "الطباعة والتطريز والملصقات", body: "اختر الطباعة الحريرية أو الطباعة البارزة أو التطريز وفق حجم التصميم والخامة. حدّد موضع الشعار والملصق والتغليف الذي تريده." },
  ],
  showcase: {
    catalogue: "/products?cat=oversized-t-shirt",
    styles: [
      { ...STREETWEAR_IMAGE, name: "تي شيرت واسع بوزن 305 غ/م²", code: "S1708" },
      { ...HOODIE_IMAGE, name: "هودي تيري مغسول بوزن 450 غ/م²", code: "2531" },
      { src: "/products/jersey/yq292-streetwear-220gsm-baseball-shorts-set/img-1.jpg", alt: "طقم بقميص بيسبول وشورت", name: "طقم بيسبول بوزن 220 غ/م²", code: "YQ292" },
    ],
  },
  faq: [
    { title: "هل يمكن التصنيع من ملف مواصفات فني؟", body: "نعم. أرسل الرسم وجدول المقاسات والخامة ومواضع الطباعة أو التطريز. إذا لم يكتمل الملف بعد، يمكنك مشاركة صور أو قطعة مرجعية." },
    { title: "ما الحد الأدنى للطلب؟", body: OPTIONS_MOQ },
    { title: "متى يبدأ إنتاج الكمية؟", body: "يبدأ بعد اعتماد العينة وتأكيد تفاصيل الطلب. نوضح المدة والتكلفة في عرض السعر وفق الكمية والخامة والتشطيب." },
  ],
  related: [TEES, HOODIE_LINK, LABELS, SHIPPING],
};

export const HOODIES: ArabicLandingCopy = {
  path: "/custom-hoodie-manufacturer",
  title: "مصنع هوديز حسب الطلب للعلامات التجارية | Mulang Apparel",
  description: "تصنيع هوديز ثقيلة حسب الطلب في الصين. خيارات بقصّة واسعة أو بسحّاب وتشطيبات بالشعار والطباعة والتطريز.",
  category: "هوديز للعلامات التجارية",
  heading: "تصنيع الهوديز حسب الطلب",
  lead: "اختر هودي بقصّة واسعة أو بسحّاب، ونسّق الخامة والقبّعة والأساور مع هوية مجموعتك. نراجع وزن القماش والمقاسات وموضع الشعار معك في مرحلة العينة.",
  image: HOODIE_IMAGE,
  section: "خيارات الخامة والقصّة والشعار",
  blocks: [
    { title: "القماش والوزن", body: "لقماش فرنش تيري حلقات من الداخل، بينما تمنح البطانة الوبرية ملمسًا أدفأ. حدّد الوزن المطلوب بالغرام لكل متر مربع عند إرسال المواصفات." },
    { title: "القصّة والتفاصيل", body: "يمكنك تعديل عرض الجسم وطول الأكمام وموضع الكتف، واختيار السحّاب أو الجيب الأمامي. نراجع شكل القبّعة والأساور والحافة في العينة." },
    { title: "الطباعة والتطريز", body: "شارك ملف الشعار وموقعه وحجمه. يساعدنا ذلك على اختيار التقنية المناسبة، كالتطريز على الصدر أو الظهر والطباعة البارزة على الخامات الثقيلة." },
  ],
  showcase: {
    catalogue: "/products?cat=hoodies",
    styles: [
      { ...HOODIE_IMAGE, name: "هودي تيري مغسول بوزن 450 غ/م²", code: "2531" },
      { src: "/products/hoodies/2519-fleece-350gsm-oversized-zip-up-hoodie/img-1.jpg", alt: "هودي واسع بسحّاب أمامي", name: "هودي بسحّاب بوزن 350 غ/م²", code: "2519" },
      { src: "/products/hoodies/w0175-heavy-weight-oversized-sweatshirt-cotton-terry-440gsm/img-1.jpg", alt: "سويت شيرت واسع برقبة مستديرة", name: "سويت شيرت تيري بوزن 440 غ/م²", code: "W0175" },
    ],
  },
  faq: [
    { title: "ما الحد الأدنى للهودي المخصّص؟", body: OPTIONS_MOQ },
    { title: "كيف أطلب عينة هودي؟", body: "أرسل صورة مرجعية أو ملف المواصفات، مع المقاسات واللون والخامة المطلوبة. نوضح سعر العينة وموعد تجهيزها حسب التفاصيل." },
    { title: "هل يمكن إضافة ملصق وتغليف لعلامتي؟", body: "نعم. اذكر نوع ملصق العلامة والتغليف الذي تحتاجه لنؤكد المواصفات والكمية والتكلفة لكل بند في عرض السعر." },
  ],
  related: [TEES, STREETWEAR_LINK, LABELS, SHIPPING],
};

export const TSHIRTS: ArabicLandingCopy = {
  path: "/t-shirt-manufacturer",
  title: "مصنع تي شيرتات حسب الطلب في الصين | Mulang Apparel",
  description: "تصنيع تي شيرتات قطنية ثقيلة بقصّات واسعة للعلامات التجارية. اختر القماش والوزن والطباعة أو التطريز، واطلب عينة وعرض سعر.",
  category: "تي شيرتات للعلامات التجارية",
  heading: "تصنيع تي شيرتات حسب الطلب",
  lead: "طوّر تي شيرت قطنيًا ثقيلًا بقصّة واسعة أو مربّعة لعلامتك. نبدأ من موديل جاهز أو من تصميمك، ونراجع وزن القماش والقياسات وموضع الطباعة أو التطريز في عينة قبل الإنتاج.",
  image: TEE_IMAGE,
  section: "اختيار القماش والقصّة وطريقة الطلب",
  blocks: [
    { title: "قطن جيرسي وقصّات واسعة", body: "اختر الوزن والملمس المناسبين لمجموعتك. يمكن مقارنة القطن الخفيف والقطن الثقيل حتى 425 غ/م² في الموديلات المرجعية، ومراجعة عرض الصدر وطول الجسم والكتف في العينة." },
    { title: "طباعة وتطريز بعلامتك", body: "أرسل الشعار بالحجم والموضع المطلوبين. ناقش الطباعة الحريرية أو البارزة أو التطريز حسب وزن القماش، وأضف ملصق الرقبة وبطاقات التعليق إذا رغبت." },
    { title: "الحد الأدنى والمدة", body: `يمكن طلب قطع سادة أو إضافة شعار على موديل جاهز من ${terms.blank.minimum} قطعة. يبدأ التفصيل من ${terms.cutAndSew.minimum} قطعة لكل موديل ولكل لون.`, facts: [
      { label: "عينة موديل جاهز", value: `${terms.blank.sampleDays} أيام` },
      { label: "عينة مع الشعار", value: `${terms.logo.sampleDays.replace("–", " إلى ")} أيام` },
      { label: "عينة بقصّة خاصة", value: `${terms.cutAndSew.sampleDays.replace("–", " إلى ")} يومًا` },
    ] },
  ],
  showcase: {
    catalogue: "/products?cat=t-shirts",
    styles: [
      { ...TEE_IMAGE, name: "تي شيرت قطني بوزن 425 غ/م²", code: "339" },
      { src: "/products/t-shirts/s1722-extra-thick-drop-shoulder-oversize-t-shirt-425gsm/img-1.jpg", alt: "تي شيرت بكتف منخفض وقصّة واسعة", name: "تي شيرت بكتف منخفض بوزن 425 غ/م²", code: "S1722" },
      { src: "/products/t-shirts/8039s25-golden-pima-cotton-145gsm-oversized-t-shirt/img-1.jpg", alt: "تي شيرت خفيف من قطن بيما", name: "تي شيرت بيما بوزن 145 غ/م²", code: "8039S25" },
    ],
  },
  faq: [
    { title: "كيف أطلب قصّة ومقاسات خاصة؟", body: "أرسل ملف المواصفات الفنية أو الرسم أو قطعة مرجعية مع جدول المقاسات. نطوّر الباترون ونراجع القصّة والخامة معك في العينة." },
    { title: "كم يستغرق إنتاج الكمية بعد اعتماد العينة؟", body: `عادةً من ${terms.logo.bulkDays.replace("–", " إلى ")} يومًا للموديلات الجاهزة مع الشعار، ومن ${terms.cutAndSew.bulkDays.replace("–", " إلى ")} يومًا للقصّ والخياطة حسب التصميم والكمية. نؤكد الجدول في عرض السعر.` },
    { title: "هل يمكن إضافة ملصقات وشحن الطلب إلى الخليج؟", body: "يمكن مناقشة ملصقات العلامة والتغليف ضمن طلب الملابس. أرسل الكمية ومدينة التسليم لنراجع خيارات الشحن وما يشمله العرض." },
  ],
  related: [STREETWEAR_LINK, HOODIE_LINK, LABELS, SHIPPING],
};

export const CONTACT: ArabicMetadata = {
  path: "/contact",
  title: "تواصل معنا لطلب عرض سعر تصنيع الملابس | Mulang Apparel",
  description: "أرسل طلب تصنيع الملابس إلى Mulang Apparel. شارك الموديل والكمية والتخصيص ومدينة التسليم لنراجع تفاصيل مشروعك.",
};

export function arabicMetadata(page: ArabicMetadata): Metadata {
  /* The five category landings are shared with the English and German sites, so
     they are annotated from the one map all three read. A page that declares an
     English sibling while the English page also declares German has to declare
     German itself — a half-declared cluster is dropped, not half-credited. */
  const alternates = isLandingPath(page.path)
    ? landingAlternates(page.path, ARABIC_PATHS[page.path])
    : pilotAlternates(page.path, "ar");
  return {
    title: page.title,
    description: page.description,
    alternates,
    openGraph: {
      type: "website",
      locale: "ar_AE",
      siteName: "Mulang Apparel",
      title: page.title,
      description: page.description,
      url: alternates.canonical,
      images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Mulang Apparel" }],
    },
  };
}
