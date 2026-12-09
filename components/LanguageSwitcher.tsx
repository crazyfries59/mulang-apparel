"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Flag } from "./flags";
import { currentLanguage, languageTargets } from "@/lib/i18n/language-targets";

const ITEM = "flex items-center gap-2.5 rounded-xl px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em]";

/**
 * Desktop language menu: the current language and a chevron, opening a panel
 * of every language this page exists in. Returns nothing when English is the
 * only one, so pages like /about or /blog keep a clean bar instead of offering
 * a menu with a single entry.
 */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);  const wrapRef = useRef<HTMLDivElement>(null);
  const targets = languageTargets(pathname);
  const current = targets.find((t) => t.code === currentLanguage(pathname)) ?? targets[0];

  /* A menu left open across a navigation would hang over the new page. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (targets.length < 2) return null;

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.name}`}
        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-[0.42rem] text-[0.7rem] font-semibold tracking-[0.14em] transition-colors ${
          open
            ? "border-violet-400/70 text-violet-300"
            : "border-white/15 text-white/85 hover:border-violet-400 hover:text-white"
        }`}
      >
        <Flag code={current.flag} className="h-2.5 w-[15px]" />
        {current.label}
        <ChevronDown
          size={12}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Mounted whether open or closed: the German and Arabic links have to be
          in the HTML, because a click-to-open menu that only renders on click
          hides every internal link to the translated pages from a crawler. */}
      <ul
        role="listbox"
        aria-label="Language"
        aria-hidden={!open}
        className={`absolute right-0 top-full z-50 mt-2 w-[9.75rem] origin-top-right rounded-2xl border border-white/10 bg-[#0f0f0f] p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.65)] transition-[opacity,transform,visibility] duration-150 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        {targets.map((target) => {
          const active = target.code === current.code;
          return (
            <li key={target.code} role="option" aria-selected={active}>
              {active ? (
                <span className={`${ITEM} text-violet-300`}>
                  <Flag code={target.flag} />
                  {target.label}
                </span>
              ) : (
                <Link
                  href={target.href}
                  prefetch={false}
                  hrefLang={target.code}
                  lang={target.code}
                  tabIndex={open ? undefined : -1}
                  onClick={() => setOpen(false)}
                  className={`${ITEM} text-white/80 transition-colors hover:bg-white/6 hover:text-white`}
                >
                  <Flag code={target.flag} />
                  {target.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The mobile menu is already a full-screen list, so it gets chips, not a menu. */
export function LanguagePills({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname() || "/";
  const targets = languageTargets(pathname);
  const current = currentLanguage(pathname);

  if (targets.length < 2) return null;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      {targets.map((target) => {
        const active = target.code === current;
        const className = `inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
          active
            ? "border-violet-500/60 text-violet-300"
            : "border-white/15 text-white/75 hover:border-violet-400 hover:text-white"
        }`;

        return active ? (
          <span key={target.code} className={className}>
            <Flag code={target.flag} />
            {target.label}
          </span>
        ) : (
          <Link
            key={target.code}
            href={target.href}
            prefetch={false}
            hrefLang={target.code}
            lang={target.code}
            onClick={onNavigate}
            className={className}
          >
            <Flag code={target.flag} />
            {target.label}
          </Link>
        );
      })}
    </div>
  );
}
