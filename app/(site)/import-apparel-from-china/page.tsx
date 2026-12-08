import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { IMPORT_HUB, IMPORT_MARKETS } from "@/lib/content/import-guides";
import { SITE_URL } from "@/lib/site";
import { metaDescription, pageTitle } from "@/lib/seo";

const PATH = "/import-apparel-from-china";

export const revalidate = 600;

export const metadata: Metadata = {
  title: pageTitle(IMPORT_HUB.title),
  description: metaDescription(IMPORT_HUB.description),
  alternates: { canonical: PATH },
  openGraph: {
    title: IMPORT_HUB.title,
    description: IMPORT_HUB.description,
    type: "article",
    url: `${SITE_URL}${PATH}`,
  },
};

export default function ImportHubPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: IMPORT_HUB.h1,
      description: IMPORT_HUB.description,
      author: { "@type": "Organization", name: "Mulang Apparel", url: SITE_URL },
      publisher: { "@type": "Organization", name: "Mulang Apparel", url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}${PATH}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Importing apparel from China", item: `${SITE_URL}${PATH}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: IMPORT_HUB.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Apparel import guides by market",
      itemListElement: IMPORT_MARKETS.map((market, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Importing apparel from China to ${market.country}`,
        url: `${SITE_URL}${PATH}/${market.slug}`,
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="pt-36 pb-10 px-6 border-b border-white/5">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <div className="flex items-center gap-2 text-xs text-white/30 mb-5">
              <Link href="/" className="hover:text-white/60 transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white/50">Import guide</span>
            </div>
            <h1 className="heading-lg">{IMPORT_HUB.h1}</h1>
            <p className="text-white/55 text-[0.95rem] leading-relaxed mt-6">{IMPORT_HUB.lede}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 pb-4">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <nav aria-label="Country import guides" className="mt-8 grid gap-3 sm:grid-cols-2">
              {IMPORT_MARKETS.map((market) => (
                <Link
                  key={market.slug}
                  href={`${PATH}/${market.slug}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-violet-400/40 hover:bg-violet-500/[0.06] transition-colors"
                >
                  <p className="text-[0.65rem] uppercase tracking-widest text-violet-300 mb-2">Market guide</p>
                  <p className="font-syne font-bold text-white text-lg leading-snug">Importing into {market.shortName}</p>
                  <p className="text-white/45 text-xs leading-relaxed mt-2 line-clamp-2">{market.atAGlance[0].value}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-violet-300 text-xs font-medium">
                    Read the guide <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </nav>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <article>
              {IMPORT_HUB.sections.map((section) => (
                <section key={section.id}>
                  <h2
                    id={section.id}
                    className="font-syne font-bold text-white text-2xl md:text-3xl leading-snug mt-12 mb-5 scroll-mt-28"
                  >
                    {section.h2}
                  </h2>
                  {section.paras.map((para) => (
                    <p key={para.slice(0, 40)} className="text-white/55 text-[0.95rem] leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2.5 my-5">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-2.5 text-white/60 text-sm leading-relaxed">
                          <CheckCircle2 size={15} className="text-violet-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="my-10 rounded-2xl border border-violet-400/25 bg-violet-500/5 p-6">
                <p className="text-violet-300 text-[0.65rem] font-semibold uppercase tracking-widest mb-3">Next step</p>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  Tell us the market you sell in, the quantity and your launch date. We will quote FOB with the line items
                  separated, and add a DDP option with the duty assumption and the date it was checked.
                </p>
                <Link href="/contact" className="btn-gradient inline-flex text-[0.65rem] py-2.5 px-5">
                  Request a quote
                </Link>
              </div>

              <h2
                id="import-faq"
                className="font-syne font-bold text-white text-2xl md:text-3xl leading-snug mt-12 mb-6 scroll-mt-28"
              >
                Common import questions
              </h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {IMPORT_HUB.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="text-white/90 font-semibold text-[0.95rem] mb-2">{faq.q}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h2 className="font-syne font-bold text-white text-xl mb-4">Go to your market</h2>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 text-sm">
                  {IMPORT_MARKETS.map((market) => (
                    <li key={market.slug}>
                      <Link
                        href={`${PATH}/${market.slug}`}
                        className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                      >
                        Importing apparel into {market.shortName}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/global-shipping"
                      className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                    >
                      Shipping terms and lead times
                    </Link>
                  </li>
                </ul>
              </div>
            </article>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-sm px-6 border-t border-white/5">
        <div className="container max-w-3xl flex flex-wrap items-center justify-between gap-4">
          <p className="text-white/45 text-sm">
            Mulang Apparel · Guangzhou, China · 21-30 days production · MOQ 50 pieces
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium">
            Talk to production <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
