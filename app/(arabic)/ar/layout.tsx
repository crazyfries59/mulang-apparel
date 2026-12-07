import type { Metadata } from "next";
import Link from "next/link";
import "../../(site)/globals.css";
import "./rtl.css";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import { SITE_URL } from "@/lib/site";
import EnglishLink from "./_components/EnglishLink";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
};

const NAVIGATION = [
  { href: ARABIC_PATHS["/"], text: "الرئيسية" },
  { href: ARABIC_PATHS["/custom-streetwear-manufacturer"], text: "أزياء الشارع" },
  { href: ARABIC_PATHS["/custom-hoodie-manufacturer"], text: "الهوديز" },
  { href: ARABIC_PATHS["/contact"], text: "طلب عرض سعر" },
];

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="arabic-site min-h-screen flex flex-col">
        <header className="border-b border-white/10 bg-[#0a0a0c]">
          <div className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5">
            <Link href="/ar" lang="en" dir="ltr" className="font-bold tracking-wider text-white">
              MULANG <span className="text-white/60">APPAREL</span>
            </Link>
            <nav aria-label="التنقل الرئيسي" className="order-last flex w-full flex-wrap gap-x-5 gap-y-2 text-sm text-white/80 md:order-none md:w-auto">
              {NAVIGATION.map(({ href, text }) => (
                <Link key={href} href={href} className="py-1 hover:text-violet-300">{text}</Link>
              ))}
            </nav>
            <EnglishLink />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 bg-[#0a0a0c]">
          <div className="container flex flex-wrap gap-x-8 gap-y-3 py-8 text-sm text-white/70">
            <p>Mulang Apparel · قوانغتشو، الصين</p>
            <Link href="/ar/contact" className="hover:text-violet-300">تواصل معنا</Link>
            <Link href="/products" hrefLang="en" className="hover:text-violet-300">كتالوج المنتجات بالإنجليزية</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
