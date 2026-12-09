import type { ReactNode } from "react";

/**
 * Small inline flags, drawn rather than pulled from an emoji font.
 *
 * Windows ships no flag emoji — 🇩🇪 renders there as the letters "DE" — which
 * is exactly the audience a B2B export site cannot afford to look broken to.
 * These are 24×16 viewBoxes, geometric enough to stay legible at 18px wide.
 */
const FLAGS: Record<string, ReactNode> = {
  /* Union Jack, simplified: two diagonals, then the cross on top. */
  gb: (
    <>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 24 16M24 0 0 16" stroke="#ffffff" strokeWidth="5" />
      <path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" strokeWidth="2" />
      <path d="M12 0V16M0 8H24" stroke="#ffffff" strokeWidth="6" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3.4" />
    </>
  ),
  de: (
    <>
      <rect width="24" height="16" fill="#000000" />
      <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
      <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
    </>
  ),
  /* Saudi Arabia stands in for Arabic. At this size the shahada reads as a
     calligraphic band; the sword below it carries the recognition. */
  sa: (
    <>
      <rect width="24" height="16" fill="#165D31" />
      <path
        d="M7 4.6c2.2 0 3.6-1 5-1s2.8 1 5 1M7 6.1c2.2 0 3.6 1 5 1s2.8-1 5-1"
        stroke="#ffffff"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M8 11.4h10" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.4 10.1v2.6" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  fr: (
    <>
      <rect width="8" height="16" fill="#002395" />
      <rect x="8" width="8" height="16" fill="#ffffff" />
      <rect x="16" width="8" height="16" fill="#ED2939" />
    </>
  ),
  it: (
    <>
      <rect width="8" height="16" fill="#009246" />
      <rect x="8" width="8" height="16" fill="#ffffff" />
      <rect x="16" width="8" height="16" fill="#CE2B37" />
    </>
  ),
  es: (
    <>
      <rect width="24" height="16" fill="#AA151B" />
      <rect y="4" width="24" height="8" fill="#F1BF00" />
    </>
  ),
  nl: (
    <>
      <rect width="24" height="16" fill="#AE1C28" />
      <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
      <rect y="10.67" width="24" height="5.33" fill="#21468B" />
    </>
  ),
};

export function Flag({ code, className = "h-3 w-[18px]" }: { code: string; className?: string }) {
  const shape = FLAGS[code] ?? (
    <>
      <rect width="24" height="16" fill="#3f3f46" />
      <circle cx="12" cy="8" r="4" fill="none" stroke="#ffffff" strokeWidth="1.2" />
    </>
  );

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 overflow-hidden rounded-[2px] ring-1 ring-inset ring-white/20 ${className}`}
    >
      <svg viewBox="0 0 24 16" preserveAspectRatio="none" className="h-full w-full">
        {shape}
      </svg>
    </span>
  );
}
