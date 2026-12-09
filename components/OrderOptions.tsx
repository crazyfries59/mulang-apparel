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
 * Kept quiet: these are reference terms, not a sales pitch, so the type stays a
 * step under the page's body copy and the block reads as a comparison table
 * rather than three hero panels. Shared by the home page, services, solutions,
 * about and the category landing pages.
 */
export default function OrderOptions({ options, labels }: OrderOptionsProps) {
  return (
    <section id="minimum-order-quantity" aria-label={labels.section} className="bg-[#09090c] px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto w-full max-w-[1216px] lg:w-[88%]">
        <div role="region" aria-label={labels.options} tabIndex={0} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300">
          <div className="grid min-w-[540px] grid-cols-3 gap-3 sm:gap-5">
            {options.map(({ title, audience, description, quantity, details, facts, href, hrefLang, action }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#19161e] px-4 py-6 text-white sm:px-6 sm:py-7 lg:px-8 lg:py-9"
              >
                <div>
                  <h2 className="font-sans text-[1.05rem] font-bold leading-tight sm:text-[1.2rem] lg:text-[1.35rem]">{title}</h2>
                  <p className="mt-1.5 text-[0.76rem] uppercase tracking-[0.12em] text-violet-300/80 lg:text-[0.8rem]">{audience}</p>
                </div>
                <p className="mt-5 text-[0.9rem] leading-relaxed text-white/70 lg:mt-6 lg:text-[0.95rem]">{description}</p>
                <div className="mt-4 space-y-2.5 text-[0.86rem] leading-relaxed text-white/60 lg:mt-5 lg:text-[0.9rem]">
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
                  className="mt-auto self-start pt-5 text-[0.86rem] font-semibold text-violet-300 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 lg:pt-6 lg:text-[0.9rem]"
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
