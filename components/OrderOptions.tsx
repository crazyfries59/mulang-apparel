import Link from "next/link";

export type OrderOption = {
  title: string;
  audience: string;
  description: string;
  quantity: string;
  details: string;
  facts: { label: string; value: string }[];
  href: string;
  hrefLang?: "en";
  action: string;
};

type OrderOptionsProps = {
  options: OrderOption[];
  labels: { section: string; options: string; quantity: string; swipeHint: string };
};

/**
 * The three ways to order, side by side.
 *
 * Kept deliberately quiet: these are reference terms, not a sales pitch, so the
 * type sits one step below body copy and the block reads as a compact comparison
 * table rather than three hero panels. Shared by the home page, services,
 * solutions, about and the category landing pages.
 */
export default function OrderOptions({ options, labels }: OrderOptionsProps) {
  return (
    <section id="minimum-order-quantity" aria-label={labels.section} className="bg-[#09090c] px-4 py-6 md:px-6 md:py-8">
      <div className="mx-auto w-full max-w-[1200px] lg:w-[84%]">
        <div role="region" aria-label={labels.options} tabIndex={0} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300">
          <div className="grid min-w-[540px] grid-cols-3 gap-2.5 sm:gap-4">
            {options.map(({ title, audience, description, quantity, details, facts, href, hrefLang, action }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-xl border border-white/10 bg-[#19161e] px-3.5 py-5 text-white sm:px-5 lg:px-6 lg:py-6"
              >
                <div>
                  <h2 className="font-sans text-[0.95rem] font-bold leading-tight sm:text-base lg:text-[1.05rem]">{title}</h2>
                  <p className="mt-1 text-[0.72rem] uppercase tracking-[0.12em] text-violet-300/80">{audience}</p>
                </div>
                <p className="mt-4 text-[0.8rem] leading-relaxed text-white/70">{description}</p>
                <div className="mt-4 space-y-2 text-[0.78rem] leading-relaxed text-white/60">
                  <p>
                    <strong className="font-semibold text-white/85">{labels.quantity}:</strong> {quantity}. {details}
                  </p>
                  {facts.map(({ label, value }) => (
                    <p key={label}>
                      <strong className="font-semibold text-white/85">{label}:</strong> {value}
                    </p>
                  ))}
                </div>
                <Link
                  href={href}
                  hrefLang={hrefLang}
                  className="mt-auto pt-4 self-start text-[0.78rem] font-semibold text-violet-300 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                >
                  {action}
                </Link>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-2 text-[0.72rem] text-white/45 min-[572px]:hidden">{labels.swipeHint}</p>
      </div>
    </section>
  );
}
