import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink, AlertTriangle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { IMPORT_MARKETS, findMarket } from "@/lib/content/import-guides";
import { SITE_URL } from "@/lib/site";
import { metaDescription, pageTitle } from "@/lib/seo";

const HUB_PATH = "/import-apparel-from-china";

export const revalidate = 600;
export const dynamicParams = false;

export function generateStaticParams() {
  return IMPORT_MARKETS.map((market) => ({ market: market.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ market: string }> }): Promise<Metadata> {
  const { market: slug } = await params;
  const market = findMarket(slug);
  if (!market) return { title: "Guide Not Found" };

  return {
    title: pageTitle(market.title),
    description: metaDescription(market.description),
    alternates: { canonical: `${HUB_PATH}/${market.slug}` },
    openGraph: {
      title: market.title,
      description: market.description,
      type: "article",
      url: `${SITE_URL}${HUB_PATH}/${market.slug}`,
    },
  };
}

export default async function ImportMarketPage({ params }: { params: Promise<{ market: string }> }) {
  const { market: slug } = await params;
  const market = findMarket(slug);
  if (!market) notFound();

  const siblings = IMPORT_MARKETS.filter((item) => item.slug !== market.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: market.h1,
      description: market.description,
      author: { "@type": "Organization", name: "Mulang Apparel", url: SITE_URL },
      publisher: { "@type": "Organization", name: "Mulang Apparel", url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}${HUB_PATH}/${market.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Import guide", item: `${SITE_URL}${HUB_PATH}` },
        { "@type": "ListItem", position: 3, name: market.shortName, item: `${SITE_URL}${HUB_PATH}/${market.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: market.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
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
              <Link href={HUB_PATH} className="hover:text-white/60 transition-colors">Import guide</Link>
              <span>/</span>
              <span className="text-white/50">{market.shortName}</span>
            </div>
            <h1 className="heading-lg">{market.h1}</h1>
            <p className="text-white/55 text-[0.95rem] leading-relaxed mt-6">{market.lede}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <div className="mt-10 rounded-2xl border border-violet-400/25 bg-violet-500/5 p-6 md:p-7">
              <p className="text-violet-300 text-[0.65rem] font-semibold uppercase tracking-widest mb-4">
                At a glance
              </p>
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {market.atAGlance.map((row) => (
                  <div key={row.label} className="text-sm leading-relaxed">
                    <dt className="text-white/40 text-xs uppercase tracking-wider mb-1">{row.label}</dt>
                    <dd className="text-white/85">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <nav aria-label="On this page" className="mt-8 border-b border-white/10 pb-6">
              <p className="text-white/45 text-xs mb-3">On this page</p>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 text-sm">
                {market.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                    >
                      {section.h2}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#market-faq"
                    className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                  >
                    Questions brands ask
                  </a>
                </li>
              </ul>
            </nav>

            <article>
              {market.sections.map((section) => (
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

              <section>
                <h2
                  id="checklist"
                  className="font-syne font-bold text-white text-2xl md:text-3xl leading-snug mt-12 mb-5 scroll-mt-28"
                >
                  Pre-shipment checklist for {market.shortName}
                </h2>
                <ul className="space-y-3 my-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  {market.checklist.map((item) => (
                    <li key={item} className="flex gap-2.5 text-white/65 text-sm leading-relaxed">
                      <CheckCircle2 size={15} className="text-violet-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="my-10 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
                <p className="flex items-center gap-2 text-amber-300 text-[0.65rem] font-semibold uppercase tracking-widest mb-2">
                  <AlertTriangle size={12} /> Rates change
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  This guide describes what does not change: who files the entry, on what value, with which label pack.
                  Duty percentages and low-value thresholds do change, so verify the current rate for your HS code in the
                  official tools below before you price a collection.
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                  {market.officialTools.map((tool) => (
                    <li key={tool.url}>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-violet-300 hover:text-white"
                      >
                        {tool.label} <ExternalLink size={10} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="my-8 p-5 rounded-2xl border border-violet-500/20 bg-violet-500/5 flex items-center justify-between gap-4 flex-wrap">
                <p className="text-white/70 text-sm">
                  Send your market, quantity and launch date - we will quote FOB with the duty assumption stated and dated.
                </p>
                <Link href="/contact" className="btn-gradient flex-shrink-0 text-[0.65rem] py-2.5 px-5">
                  Request a quote
                </Link>
              </div>

              <h2
                id="market-faq"
                className="font-syne font-bold text-white text-2xl md:text-3xl leading-snug mt-12 mb-6 scroll-mt-28"
              >
                Questions brands ask about {market.shortName}
              </h2>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {market.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <h3 className="text-white/90 font-semibold text-[0.95rem] mb-2">{faq.q}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h2 className="font-syne font-bold text-white text-xl mb-4">Importing to another market</h2>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 text-sm">
                  {siblings.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`${HUB_PATH}/${item.slug}`}
                        className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                      >
                        Importing apparel into {item.shortName}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={HUB_PATH}
                      className="text-violet-300 hover:text-white underline underline-offset-4 decoration-violet-400/30"
                    >
                      What decides your landed cost
                    </Link>
                  </li>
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
