import Image from "next/image";
import Link from "next/link";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import type { ArabicLandingCopy } from "./content";

export default function ArabicLanding({ page }: { page: ArabicLandingCopy }) {
  return (
    <>
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,#26153b,transparent_55%)]">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 font-semibold text-violet-300">{page.category}</p>
            <h1 className="heading-xl mb-5 text-white">{page.heading}</h1>
            <p className="max-w-xl text-lg leading-loose text-white/75">{page.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={ARABIC_PATHS["/contact"]} className="btn-gradient">اطلب عرض سعر</Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-[#15131b]">
            <Image src={page.image.src} alt={page.image.alt} fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover" preload />
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <h2 className="heading-lg mb-7">{page.section}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {page.blocks.map(({ title, body }) => (
            <article key={title} className="glass-card p-6">
              <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
              <p className="leading-loose text-white/75">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0e0c12]">
        <div className="container grid gap-8 py-12 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="heading-lg mb-4">أسئلة قبل الطلب</h2>
            <p className="leading-loose text-white/75">أرسل التصميم أو الصور المرجعية والكمية والمدينة التي تريد الشحن إليها.</p>
          </div>
          <div className="divide-y divide-white/10">
            {page.faq.map(({ title, body }) => (
              <div className="py-4 first:pt-0" key={title}>
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <p className="leading-loose text-white/75">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container flex flex-wrap items-center gap-4 py-9">
        <Link href={ARABIC_PATHS["/custom-streetwear-manufacturer"]} className="btn-ghost">تصنيع أزياء الشارع</Link>
        <Link href={ARABIC_PATHS["/custom-hoodie-manufacturer"]} className="btn-ghost">تصنيع الهوديز</Link>
        <Link href={ARABIC_PATHS["/contact"]} className="btn-gradient">ناقش مشروعك معنا</Link>
      </section>
    </>
  );
}
