import type { Metadata } from "next";
import Link from "next/link";
import "../../(site)/globals.css";
import "./rtl.css";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";
import { SALES_WHATSAPP_URL, SITE_URL } from "@/lib/site";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
};

const NAVIGATION = [
  { href: ARABIC_PATHS["/"], text: "الرئيسية" },
  { href: "/ar/products", text: "المنتجات" },
  { href: ARABIC_PATHS["/t-shirt-manufacturer"], text: "التي شيرتات" },
  { href: ARABIC_PATHS["/custom-streetwear-manufacturer"], text: "أزياء الشارع" },
  { href: ARABIC_PATHS["/custom-hoodie-manufacturer"], text: "الهوديز" },
  { href: ARABIC_PATHS["/labels-tags-packaging"], text: "الملصقات والتغليف" },
  { href: ARABIC_PATHS["/global-shipping"], text: "الشحن الدولي" },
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
            <nav aria-label="التنقل الرئيسي" className="order-last flex w-full flex-wrap gap-x-4 gap-y-1 text-sm text-white/85 lg:order-none lg:w-auto">
              {NAVIGATION.map(({ href, text }) => (
                <Link key={href} href={href} className="py-2 hover:text-violet-300 focus-visible:text-violet-300">{text}</Link>
              ))}
            </nav>
            <div dir="ltr">
              <LanguageSwitcher />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 bg-[#0a0a0c]">
          <div className="container flex flex-wrap gap-x-8 gap-y-3 py-8 text-sm text-white/70">
            <p>Mulang Apparel · قوانغتشو، الصين</p>
            <Link href={ARABIC_PATHS["/contact"]} className="hover:text-violet-300">تواصل معنا</Link>
            <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-violet-300">واتساب</a>
            <Link href="/products" hrefLang="en" className="hover:text-violet-300">كتالوج المنتجات بالإنجليزية</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
