import type { Metadata } from "next";
import Link from "next/link";
import "../../(site)/globals.css";
import { SITE_URL, SALES_WHATSAPP_URL } from "@/lib/site";
import { localePath } from "@/lib/i18n/locales";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
};

/* Only pages that exist. A navigation item pointing at a 404 costs more trust
   than a short menu, so the category landing pages join this list as they ship
   rather than ahead of them. With the five category pages live, the German
   header now carries the same commercial keywords as the English one — a
   language without its own category pages is a translated brochure. */
const CATEGORY_NAV = [
  { href: "/de/t-shirt-manufacturer", text: "T-Shirts" },
  { href: "/de/custom-hoodie-manufacturer", text: "Hoodies" },
  { href: "/de/custom-pants-manufacturer", text: "Sweathosen" },
  { href: "/de/custom-streetwear-manufacturer", text: "Streetwear" },
  { href: "/de/custom-caps-manufacturer", text: "Caps" },
];

const NAVIGATION = [
  { href: "/de", text: "Startseite" },
  { href: "/de/products", text: "Produkte" },
  ...CATEGORY_NAV,
  { href: "/de/contact", text: "Angebot anfragen" },
];

export default function GermanLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className="dark">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-white/10 bg-[#0a0a0c]">
          <div className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5">
            <Link href="/de" className="font-bold tracking-wider text-white">
              MULANG <span className="text-white/60">APPAREL</span>
            </Link>
            <nav
              aria-label="Hauptnavigation"
              className="order-last flex w-full flex-wrap gap-x-4 gap-y-1 text-sm text-white/85 lg:order-none lg:w-auto"
            >
              {NAVIGATION.map(({ href, text }) => (
                <Link key={href} href={href} className="py-2 hover:text-violet-300 focus-visible:text-violet-300">
                  {text}
                </Link>
              ))}
            </nav>
            <Link href="/" hrefLang="en" className="text-sm text-white/50 hover:text-violet-300">
              English
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 bg-[#0a0a0c]">
          <div className="container flex flex-wrap gap-x-8 gap-y-3 py-8 text-sm text-white/70">
            <p>Mulang Apparel · Guangzhou, China</p>
            {CATEGORY_NAV.map(({ href, text }) => (
              <Link key={href} href={href} className="hover:text-violet-300">
                {text}
              </Link>
            ))}
            <Link href={localePath("de", "/contact")} className="hover:text-violet-300">
              Kontakt
            </Link>
            <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-violet-300">
              WhatsApp
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
