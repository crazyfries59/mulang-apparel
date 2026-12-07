import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import type { ArabicLandingCopy } from "./content";

type Props = { page: ArabicLandingCopy; afterHero?: ReactNode };

export default function ArabicLanding({ page, afterHero }: Props) {
  return (
    <>
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,#26153b,transparent_55%)]">
        <div className="container grid items-center gap-8 py-10 md:grid-cols-2 md:gap-10 md:py-16">
          <div>
            <p className="mb-3 font-semibold text-violet-300">{page.category}</p>
            <h1 className="arabic-hero-title mb-5 font-bold text-white">{page.heading}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/80">{page.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={ARABIC_PATHS["/contact"]} className="btn-gradient">{page.action ?? "اطلب عرض سعر"}</Link>
              {page.path === "/" && (
                <a href="#minimum-order-quantity" className="btn-ghost">الحد الأدنى والأسعار</a>
              )}
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-[#15131b]">
            <Image src={page.image.src} alt={page.image.alt} fill sizes="(min-width: 768px) 45vw, 95vw" className="object-cover" preload />
          </div>
        </div>
      </section>

      {afterHero}

      <section className="container py-12 md:py-16">
        <h2 className="heading-lg mb-7">{page.section}</h2>
        <div className={`grid gap-4 md:grid-cols-2 ${page.blocks.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {page.blocks.map(({ title, body, facts, image, link }) => (
            <article key={title} className="glass-card overflow-hidden">
              {image && (
                <div className="relative aspect-[5/3] bg-[#15131b]">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 95vw" className="object-cover" />
                </div>
              )}
              <div className="p-6">
                <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
                <p className="leading-relaxed text-white/80">{body}</p>
                {facts && (
                  <dl className="mt-4 divide-y divide-white/10 rounded-xl border border-violet-400/25 bg-violet-500/5 px-4 py-1">
                    {facts.map(({ label, value }) => (
                      <div key={label} className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-2">
                        <dt className="text-white/75">{label}</dt>
                        <dd className="font-semibold text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {link && (
                  <Link href={ARABIC_PATHS[link.path]} className="mt-4 inline-block text-violet-300 underline underline-offset-4">
                    {link.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {page.showcase && (
        <section className="border-t border-white/10 bg-[#101014]">
          <div className="container py-10 md:py-12">
            <h2 className="heading-lg mb-3">موديلات مرجعية للتخصيص</h2>
            <p className="mb-6 text-white/75">اختر القصّة أو التشطيب الذي يناسب مجموعتك، واذكر الرمز عند طلب عرض السعر.</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {page.showcase.styles.map(({ src, alt, name, code }) => (
                <figure key={code} className="overflow-hidden rounded-2xl border border-white/10 bg-[#15131b]">
                  <div className="relative aspect-square">
                    <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="p-3 sm:p-4">
                    <span className="block font-semibold">{name}</span>
                    <bdi className="text-sm text-violet-300" dir="ltr">{code}</bdi>
                  </figcaption>
                </figure>
              ))}
            </div>
            <Link href={page.showcase.catalogue} hrefLang="en" className="mt-6 inline-block text-violet-300 underline underline-offset-4">
              تصفّح المزيد في الكتالوج الإنجليزي
            </Link>
          </div>
        </section>
      )}

      <section className="border-t border-white/10 bg-[#0e0c12]">
        <div className="container grid gap-8 py-12 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="heading-lg mb-4">{page.faqTitle ?? "أسئلة قبل الطلب"}</h2>
            <p className="leading-relaxed text-white/80">أرسل التصميم أو الصور المرجعية والكمية ومدينة التسليم لمناقشة طلبك.</p>
          </div>
          <div className="divide-y divide-white/10">
            {page.faq.map(({ title, body }) => (
              <div className="py-4 first:pt-0" key={title}>
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <p className="leading-relaxed text-white/80">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="صفحات ذات صلة" className="container flex flex-wrap items-center gap-3 py-9">
        {page.related.map(({ path, label }) => (
          <Link key={path} href={ARABIC_PATHS[path]} className="btn-ghost">{label}</Link>
        ))}
        <Link href={ARABIC_PATHS["/contact"]} className="btn-gradient">ناقش مشروعك معنا</Link>
      </section>
    </>
  );
}
