"use client";

import { FILTER_FIELDS, type FilterKey } from "@/app/(site)/products/data";
import { catalogCopy, specValue } from "@/lib/i18n/catalog-copy";
import type { SiteLocale } from "@/lib/i18n/locales";

/**
 * The "Filter by specs" panel.
 *
 * Used by /products and by the three category archives so a buyer can narrow a
 * shelf the same way wherever they land. Purely presentational: the owner of
 * the list holds the selection. The field labels and option values are
 * translated for de/ar; the style names this panel sits next to stay English.
 */
export default function SpecFilterPanel({
  options,
  selected,
  activeCount,
  open,
  onToggle,
  onToggleField,
  onClearField,
  onClear,
  locale = "en",
}: {
  options: Record<FilterKey, string[]>;
  selected: Partial<Record<FilterKey, string>>;
  activeCount: number;
  open: boolean;
  onToggle: () => void;
  onToggleField: (key: FilterKey, value: string) => void;
  onClearField: (key: FilterKey) => void;
  onClear: () => void;
  locale?: SiteLocale;
}) {
  const copy = catalogCopy(locale);
  const t = copy?.ui;
  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-xs uppercase tracking-widest text-white/80 transition-colors hover:text-white"
      >
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          {t?.filterBySpecs ?? "Filter by specs"}{activeCount ? ` · ${activeCount} ${t?.active ?? "active"}` : ""}
        </span>
        <span className="flex items-center gap-3">
          {activeCount > 0 && (
            <span
              role="button"
              tabIndex={0}
              onClick={(event) => {
                event.stopPropagation();
                onClear();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.stopPropagation();
                  onClear();
                }
              }}
              className="normal-case tracking-normal text-violet-400 hover:text-violet-300"
            >
              {t?.clear ?? "Clear"}
            </span>
          )}
          <span className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
        </span>
      </button>

      {open && (
        <div className="divide-y divide-white/[0.06] border-t border-white/10">
          {FILTER_FIELDS.map((field) => {
            const fieldOptions = options[field.key];
            if (!fieldOptions.length) return null;
            const chosen = selected[field.key];
            const isAll = !chosen || !fieldOptions.includes(chosen);
            return (
              <div key={field.key} className="flex items-start gap-3 px-4 py-2.5">
                <span className="w-24 flex-shrink-0 pt-1.5 text-[0.62rem] uppercase tracking-widest text-white/45">
                  {t?.fields?.[field.key] ?? field.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => onClearField(field.key)}
                    className={`rounded-full border px-2.5 py-1 text-[0.74rem] transition-colors ${
                      isAll
                        ? "border-violet-500/50 bg-violet-500/15 text-violet-300"
                        : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {t?.all ?? "All"}
                  </button>
                  {fieldOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onToggleField(field.key, option)}
                      className={`rounded-full border px-2.5 py-1 text-[0.74rem] transition-colors ${
                        chosen === option
                          ? "border-violet-500/50 bg-violet-500/15 text-violet-300"
                          : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {specValue(locale, option)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
