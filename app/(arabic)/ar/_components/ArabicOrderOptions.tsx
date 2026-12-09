import OrderOptions, { type OrderOption } from "@/components/OrderOptions";
import { APPAREL_ORDER_TERMS as terms } from "@/lib/content/apparel-order-terms";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";

const OPTIONS: OrderOption[] = [
  {
    title: "١. ملابس سادة بالجملة",
    audience: "لتجّار الجملة",
    description: "اطلب ملابس جاهزة من مجموعة منتجاتنا.",
    quantity: `${terms.blank.minimum} قطعة`,
    details: "يمكنك الجمع بين موديلات وألوان ومقاسات مختلفة.",
    facts: [
      { label: "مدة تجهيز العينة", value: `${terms.blank.sampleDays} أيام` },
      { label: "سعر العينة", value: `من ${terms.blank.sampleUsd.replace("–", " إلى ")} دولارًا أمريكيًا للقطعة` },
      { label: "سعر الجملة", value: "حسب السعر المعروض في صفحة المنتج. أرسل عنوانك لنحسب تكلفة الشحن." },
    ],
    bullets: ["بدون رسوم تصميم أو إعداد", "مخزون جاهز وعينة خلال 3 أيام", "الجمع بين الموديلات والألوان والمقاسات"],
    href: "/products",
    hrefLang: "en",
    action: "تصفّح الكتالوج الإنجليزي",
  },
  {
    title: "٢. إضافة شعارك",
    audience: "لأصحاب العلامات الناشئة",
    description: "أضف شعارك إلى موديل جاهز بالطباعة أو التطريز، أو أضف ملصق علامتك التجارية.",
    quantity: `${terms.logo.minimum} قطعة`,
    details: "يمكنك الجمع بين موديلات وألوان ومقاسات مختلفة.",
    facts: [
      { label: "مدة تجهيز العينة", value: `من ${terms.logo.sampleDays.replace("–", " إلى ")} أيام حسب التصميم النهائي` },
      { label: "مدة إنتاج الكمية", value: `من ${terms.logo.bulkDays.replace("–", " إلى ")} يومًا` },
      { label: "سعر العينة", value: `${terms.logo.sampleUsd} دولارًا أمريكيًا للقطعة` },
      { label: "سعر الجملة", value: "اختر الموديل وأرسل شعارك لطلب عرض سعر. أرسل عنوانك لتقدير تكلفة الشحن." },
    ],
    bullets: ["طباعة أو تطريز أو ملصق خاص", "حد أدنى 50 قطعة بمقاسات مختلطة", "اعتماد العينة قبل الإنتاج"],
    href: ARABIC_PATHS["/contact"],
    action: "ناقش تفاصيل شعارك",
  },
  {
    title: "٣. قصّ وخياطة حسب الطلب",
    audience: "للعلامات التجارية للأزياء",
    description: "طوّر قطعة من رسمك أو من ملف المواصفات الفنية، واختر القصّة والخامة والتشطيب.",
    quantity: `${terms.cutAndSew.minimum} قطعة`,
    details: `لكل موديل ولكل لون (${terms.cutAndSew.sizes} مقاسات).`,
    facts: [
      { label: "مدة تجهيز العينة", value: `من ${terms.cutAndSew.sampleDays.replace("–", " إلى ")} يومًا بعد تأكيد التفاصيل` },
      { label: "سعر العينة", value: `${terms.cutAndSew.sampleUsd} دولارًا أمريكيًا للقطعة حسب التصميم، وقد تُضاف تكلفة الطباعة أو التطريز` },
      { label: "مدة إنتاج الكمية", value: `من ${terms.cutAndSew.bulkDays.replace("–", " إلى ")} يومًا حسب التصميم والكمية` },
      { label: "سعر الجملة", value: "يُحدّد في عرض السعر بعد تأكيد الكمية والتصميم والقماش." },
    ],
    bullets: ["تصنيع من رسمك أو ملف المواصفات", "100 قطعة لكل موديل ولون", "عينة خلال 8 إلى 15 يومًا"],
    href: ARABIC_PATHS["/contact"],
    action: "ناقش تصميمك",
  },
];

export default function ArabicOrderOptions() {
  return (
    <OrderOptions
      options={OPTIONS}
      labels={{
        section: "طرق الطلب والحد الأدنى للكميات",
        options: "طرق طلب الملابس",
        quantity: "الحد الأدنى للطلب",
        swipeHint: "اسحب أفقيًا لمقارنة طرق الطلب الثلاث.",
      }}
    />
  );
}
