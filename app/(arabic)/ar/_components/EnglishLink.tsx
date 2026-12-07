"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ARABIC_PATHS } from "@/lib/i18n/pilot-routes";

export default function EnglishLink() {
  const pathname = usePathname();
  const english = Object.entries(ARABIC_PATHS).find(([, arabic]) => arabic === pathname)?.[0] ?? "/";
  return (
    <Link href={english} hrefLang="en" lang="en" dir="ltr" className="rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:border-violet-400">
      English
    </Link>
  );
}
