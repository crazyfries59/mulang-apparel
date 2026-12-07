import ArabicInquiryForm from "../_components/ArabicInquiryForm";
import { CONTACT, arabicMetadata } from "../_components/content";

export const metadata = arabicMetadata(CONTACT);

export default function ArabicContactPage() {
  return (
    <section className="container grid gap-8 py-12 md:grid-cols-[1fr_1.3fr] md:py-20">
      <div>
        <h1 className="heading-xl mb-5">اطلب عرض سعر لمشروعك</h1>
        <p className="mb-6 text-lg leading-loose text-white/75">
          أخبرنا بنوع القطعة والكمية وطريقة التخصيص والمدينة التي تريد الشحن إليها. يمكنك إرسال ملف المواصفات أو الصور المرجعية عند متابعة الطلب.
        </p>
        <a className="mb-4 inline-block text-violet-300 underline underline-offset-4" dir="ltr" href="mailto:max@mulangapparel.com">
          max@mulangapparel.com
        </a>
      </div>
      <ArabicInquiryForm />
    </section>
  );
}
