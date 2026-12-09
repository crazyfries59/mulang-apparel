import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SALES_WHATSAPP_URL } from "@/lib/site";
import { alternatesFor } from "@/lib/i18n/locales";

/**
 * German enquiry page.
 *
 * There is no German form yet, and a half-translated form is worse than none, so
 * this page routes the enquiry through WhatsApp — which is how most of these
 * buyers actually open a conversation — and points at the English form for
 * anyone who prefers email. Replace it once a German form ships.
 */
export const revalidate = 600;

const TITLE = "Angebot anfragen – Muster, Mindestmenge und Produktionszeit | Mulang Apparel";
const DESCRIPTION =
  "Angebot für Auftragsfertigung anfragen: Referenzstück oder Tech Pack senden, Antwort innerhalb von 48 Stunden zu Stoff, Mindestmenge und Produktionszeit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/de/contact", languages: alternatesFor("/contact") },
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "de_DE" },
};

const CHECKLIST = [
  "Referenzstück, Foto oder Tech Pack",
  "Stoff und Gewicht, falls schon entschieden",
  "Größenlauf und Stückzahl pro Farbe",
  "Zielmarkt und gewünschter Liefertermin",
];

export default function GermanContactPage() {
  return (
    <section className="pt-28 pb-24 px-6">
      <div className="max-w-[880px] mx-auto">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-violet-400/80 mb-3">
          Anfrage
        </p>
        <h1 className="font-display-serif text-white text-[clamp(1.9rem,3.4vw,3rem)] leading-tight mb-6">
          Angebot anfragen
        </h1>
        <p className="text-white/60 text-base leading-relaxed mb-4">
          Schicken Sie uns ein Referenzstück, ein Foto oder ein Tech Pack. Sie erhalten innerhalb von 48 Stunden eine
          Einschätzung zu Stoff, Gewicht, Mindestmenge und Produktionszeit – bevor irgendetwas kalkuliert wird.
        </p>
        <p className="text-white/45 text-sm leading-relaxed mb-8">
          Ein Angebot ohne Muster ist bei uns die Ausnahme: Zwei Webereien können denselben Stoff gleich benennen und
          trotzdem Ware liefern, die 40 g/m² auseinanderliegt. Deshalb gleichen wir zuerst den Griff ab.
        </p>

        <div className="rounded-2xl border border-white/10 bg-[#0e0e10] p-6 sm:p-8 mb-8">
          <p className="text-white font-semibold text-sm mb-3">Hilfreich für ein schnelles Angebot</p>
          <ul className="space-y-2">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/55 leading-relaxed">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-violet-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={SALES_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white text-[0.67rem] font-bold tracking-wider uppercase rounded-full hover:opacity-90 transition-opacity"
          >
            Per WhatsApp anfragen
          </a>
          <Link
            href="/contact"
            hrefLang="en"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/8 border border-white/12 text-white text-[0.67rem] font-bold tracking-wider uppercase rounded-full hover:bg-white/14 transition-colors"
          >
            Formular (Englisch)
          </Link>
        </div>

        <div className="border-t border-white/8 pt-6 text-sm text-white/40 leading-relaxed">
          <p className="mb-2">
            Mulang Apparel · Guangzhou, China ·{" "}
            <Link href="/de/products" className="text-violet-400 hover:text-violet-300">
              Sortiment ansehen
            </Link>
          </p>
          <p>
            Antwort in der Regel innerhalb eines Werktags. Anfragen aus Deutschland, Österreich und der Schweiz werden
            auf Deutsch beantwortet.
          </p>
        </div>
      </div>
    </section>
  );
}
