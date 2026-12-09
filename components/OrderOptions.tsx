import Link from "next/link";

export type OrderOption = {
  title: string;
  audience: string;
  description: string;
  quantity: string;
  details: string;
  facts: { label: string; value: string }[];
  bullets?: string[];
  href: string;
  hrefLang?: "en";
  action: string;
};

type OrderOptionsProps = {
  options: OrderOption[];
  labels: { section: string; options: string; quantity: string; swipeHint: string };
};

/** "1. Blank Wholesale" / "١. ملابس سادة" → "Blank Wholesale". */
const stripNumbering = (title: string) => title.replace(/^[\d٠-٩]+[.．]\s*/, "");

/** "Mix styles, colors and sizes." → "mix styles, colors and sizes", for use in brackets. */
const asClause = (text: string) => text.charAt(0).toLowerCase() + text.slice(1).replace(/\.$/, "");

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-[0.3rem] h-3 w-3 flex-none text-violet-300/70">
    <path d="M2.5 8.5 6 12l7.5-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 flex-none rtl:rotate-180">
    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The three ways to order, side by side.
 *
 * Modelled on the reference catalogue's terms block: a quiet eyebrow, a serif
 * title, one violet line of positioning, a dashed rule, label/value rows, three
 * supporting ticks and a full-width pill that closes each card. All three cards
 * carry the same weight — no card is flagged as the recommended one.
 */
export default function OrderOptions({ options, labels }: OrderOptionsProps) {
  return (
    <section id="minimum-order-quantity" aria-label={labels.section} className="bg-[#09090c] px-4 py-10 md:px-6 md:py-12">
      <div className="mx-auto w-full max-w-[1180px] lg:w-[86%]">
        <div
          role="region"
          aria-label={labels.options}
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
        >
          <div className="grid min-w-[620px] grid-cols-3 items-stretch gap-3 sm:gap-5">
            {options.map(({ title, audience, description, quantity, details, facts, bullets, href, hrefLang, action }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-[18px] border border-white/[0.09] bg-[#121016] px-4 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-8"
              >
                <p className="text-[0.66rem] uppercase tracking-[0.18em] text-white/40 sm:text-[0.7rem]">{audience}</p>
                <h2 className="mt-2 font-display-serif text-[1.2rem] leading-tight text-white sm:text-[1.45rem] lg:text-[1.6rem]">
                  {stripNumbering(title)}
                </h2>
                <p className="mt-2 text-[0.82rem] leading-snug text-violet-300/85 sm:text-[0.86rem]">{description}</p>

                <div className="mt-5 space-y-2.5 border-t border-dashed border-white/15 pt-5 text-[0.8rem] leading-snug sm:text-[0.84rem]">
                  <p className="text-white/60">
                    <strong className="font-semibold text-white">{labels.quantity}:</strong> {quantity} ({asClause(details)})
                  </p>
                  {facts.map(({ label, value }) => (
                    <p key={label} className="text-white/60">
                      <strong className="font-semibold text-white">{label}:</strong> {value}
                    </p>
                  ))}
                </div>

                {bullets && bullets.length > 0 && (
                  <ul className="mt-5 space-y-1.5 text-[0.78rem] leading-snug text-white/50 sm:text-[0.82rem]">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <Check />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-7">
                  <Link
                    href={href}
                    hrefLang={hrefLang}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white/[0.05] px-4 py-3 text-[0.82rem] font-semibold text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-violet-500 hover:ring-violet-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 sm:text-[0.86rem]"
                  >
                    {action}
                    <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[0.72rem] text-white/45 min-[652px]:hidden">{labels.swipeHint}</p>
      </div>
    </section>
  );
}
