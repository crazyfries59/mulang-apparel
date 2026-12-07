import ArabicInquiryForm from "../_components/ArabicInquiryForm";
import { CONTACT, arabicMetadata } from "../_components/content";
import { SALES_WHATSAPP_URL } from "@/lib/site";

export const metadata = arabicMetadata(CONTACT);

const message = "مرحبًا Mulang Apparel، أودّ طلب عرض سعر لتصنيع الملابس. نوع المنتج: … الكمية: … مدينة وبلد التسليم: …";

export default function ArabicContactPage() {
  return (
    <section className="container grid gap-8 py-12 md:grid-cols-[1fr_1.3fr] md:py-20">
      <div>
        <h1 className="arabic-hero-title mb-5 font-bold">اطلب عرض سعر لمشروعك</h1>
        <p className="mb-6 text-lg leading-loose text-white/75">
          أخبرنا بنوع القطعة والكمية وطريقة التخصيص والمدينة التي تريد الشحن إليها. يمكنك إرسال ملف المواصفات أو الصور المرجعية عند متابعة الطلب.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`${SALES_WHATSAPP_URL}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            راسلنا عبر واتساب
          </a>
          <a className="text-violet-300 underline underline-offset-4" dir="ltr" href="mailto:max@mulangapparel.com">
            max@mulangapparel.com
          </a>
        </div>
      </div>
      <ArabicInquiryForm />
    </section>
  );
}
