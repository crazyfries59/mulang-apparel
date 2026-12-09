import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SALES_WHATSAPP_URL } from "@/lib/site";
import { alternatesFor } from "@/lib/i18n/locales";

/**
 * German home page.
 *
 * Not a translation of the English home: that page carries a filter-driven
 * catalogue wall and an order-terms block built around English copy. This one is
 * the German entry point that exists to do three things — say what the factory
 * does, link into the catalogue so the 331 German product pages are reachable,
 * and take an enquiry. It grows as the German pages behind it ship.
 */
export const revalidate = 600;

const TITLE = "Bekleidungshersteller in China – Auftragsfertigung ab 50 Stück | Mulang Apparel";
const DESCRIPTION =
  "Auftragsfertigung für Bekleidungsmarken: T-Shirts, Hoodies und Sweatpants ab 50 Stück pro Modell und Farbe. Eigenes Muster, eigene Stoffe, Produktion in Guangzhou, 21–30 Tage nach Mustergenehmigung.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/de", languages: alternatesFor("/") },
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "de_DE" },
};

/* The cards point at the category landing pages, not at a filtered catalogue
   view: those pages carry the commercial keyword ("T-Shirt Hersteller") and the
   specification detail, and they link on to the filtered model lists. A home
   page that sends buyers to a product grid instead leaves the money pages with
   nothing but the header linking to them. */
const CATEGORIES = [
  {
    href: "/de/t-shirt-manufacturer",
    label: "T-Shirts",
    copy: "145 Modelle, 145–425 g/m², oversized, boxy und Regular. Siebdruck, Stückfärbung und Stickerei im Haus.",
  },
  {
    href: "/de/custom-hoodie-manufacturer",
    label: "Hoodies",
    copy: "73 Modelle, 300–500 g/m² Fleece und French Terry. Pullover, Zip und Crewneck, Säurewäsche und Puffdruck.",
  },
  {
    href: "/de/custom-pants-manufacturer",
    label: "Sweatpants & Shorts",
    copy: "63 Modelle, 240–450 g/m². Gerader, weiter und boxiger Schnitt, Bund mit echtem Elastikkern.",
  },
];

const FACTS = [
  { label: "Mindestmenge", value: "ab 50 Stück pro Modell und Farbe" },
  { label: "Produktionszeit", value: "21–30 Tage nach Mustergenehmigung" },
  { label: "Muster", value: "Vorproduktionsmuster vor jeder Serie" },
  { label: "Fertigung", value: "Eigene Näherei, Wäscherei und Stickerei in Guangzhou" },
];

const STEPS = [
  {
    n: "01",
    t: "Tech Pack oder Referenzstück",
    d: "Senden Sie ein Tech Pack, ein Referenzstück oder eine Skizze. Wir klären Stoff, Gewicht, Passform und Veredelung, bevor kalkuliert wird.",
  },
  {
    n: "02",
    t: "Muster und Freigabe",
    d: "Sie erhalten ein Vorproduktionsmuster mit Stoff- und Farbmuster. Erst nach Ihrer schriftlichen Freigabe beginnt die Serie.",
  },
  {
    n: "03",
    t: "Serie und Versand",
    d: "Die Serie läuft 21–30 Tage. Versand ab Guangzhou per Luft- oder Seefracht, Dokumente und Verpackung nach Ihrer Vorgabe.",
  },
];

export default function GermanHomePage() {
  return (
    <>
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-[1180px] mx-auto">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-4">
            Auftragsfertigung · Cut-and-Sew · Private Label
          </p>
          <h1 className="font-display-serif text-white text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.1] max-w-[900px] mb-6">
            Bekleidungshersteller für Marken, die Stoff und Passform selbst entscheiden
          </h1>
          <p className="text-white/60 text-base leading-relaxed max-w-[760px] mb-4">
            Wir fertigen T-Shirts, Hoodies, Sweatpants und Kopfbedeckungen in Guangzhou – ab 50 Stück pro Modell und Farbe.
            Gewicht, Garn, Schnitt und Veredelung legen Sie fest; wir sagen Ihnen vorher, was in Serie hält und was nicht.
          </p>
          <p className="text-white/45 text-sm leading-relaxed max-w-[760px] mb-8">
            331 Modelle stehen bereits im Programm und lassen sich als Ausgangspunkt nehmen: Stoff wechseln, Passform ändern,
            Oberfläche neu aufsetzen. Oder Sie bringen ein eigenes Tech Pack mit.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/de/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-[0.67rem] font-bold tracking-wider uppercase rounded-full hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-shadow"
            >
              Alle 331 Modelle
            </Link>
            <Link
              href="/de/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/8 border border-white/12 text-white text-[0.67rem] font-bold tracking-wider uppercase rounded-full hover:bg-white/14 transition-colors"
            >
              Angebot anfragen
            </Link>
            <a
              href={SALES_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white text-[0.67rem] font-bold tracking-wider uppercase rounded-full hover:opacity-90 transition-opacity"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="pb-16 px-6">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/8 border border-white/8 rounded-2xl overflow-hidden">
          {FACTS.map((fact) => (
            <div key={fact.label} className="bg-[#0a0a0c] px-6 py-5">
              <p className="text-[0.6rem] uppercase tracking-[0.18em] text-white/35 mb-2">{fact.label}</p>
              <p className="text-white/80 text-sm leading-snug">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-16 px-6">
        <div className="max-w-[1180px] mx-auto">
          <h2 className="font-display-serif text-white text-2xl mb-6">Sortiment</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {CATEGORIES.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="group rounded-2xl border border-white/10 bg-[#0e0e10] p-6 hover:border-white/20 transition-colors"
              >
                <p className="font-display-serif text-white text-xl mb-2 group-hover:text-violet-300 transition-colors">
                  {category.label}
                </p>
                <p className="text-white/45 text-sm leading-relaxed">{category.copy}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/de/custom-streetwear-manufacturer" className="text-violet-400 hover:text-violet-300 font-medium">
              Streetwear-Hersteller
            </Link>
            <Link href="/de/custom-caps-manufacturer" className="text-violet-400 hover:text-violet-300 font-medium">
              Caps-Hersteller
            </Link>
            <Link href="/de/products" className="text-violet-400 hover:text-violet-300 font-medium">
              Alle 331 Modelle
            </Link>
          </p>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-[1180px] mx-auto">
          <h2 className="font-display-serif text-white text-2xl mb-6">So läuft ein Auftrag</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {STEPS.map((step) => (
              <div key={step.n} className="rounded-2xl border border-white/10 bg-[#0e0e10] p-6">
                <p className="gradient-text font-display-serif text-2xl mb-2">{step.n}</p>
                <p className="text-white font-semibold text-sm mb-2">{step.t}</p>
                <p className="text-white/45 text-xs leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-[1180px] mx-auto rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent py-10 px-6 text-center">
          <p className="font-display-serif text-white text-3xl tracking-tight mb-2">
            MULANG <span className="gradient-text">APPAREL</span>
          </p>
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6">
            Auftragsfertigung für Bekleidung · Guangzhou, China
          </p>
          <p className="text-white/55 text-sm max-w-[640px] mx-auto leading-relaxed">
            Schicken Sie ein Referenzstück oder ein Tech Pack, dann erhalten Sie innerhalb von 48 Stunden eine
            Einschätzung zu Stoff, Gewicht, Mindestmenge und Produktionszeit. Ein Angebot ohne Muster ist bei uns
            die Ausnahme, nicht die Regel.
          </p>
        </div>
      </section>
    </>
  );
}
