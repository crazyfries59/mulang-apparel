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

export default function OrderOptions({ options, labels }: OrderOptionsProps) {
  return (
    <section id="minimum-order-quantity" aria-label={labels.section} className="bg-[#09090c] px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto w-full max-w-[1200px] lg:w-[84%]">
        <div role="region" aria-label={labels.options} tabIndex={0} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300">
          <div className="grid min-w-[570px] grid-cols-3 gap-3 sm:gap-5">
            {options.map(({ title, audience, description, quantity, details, facts, href, hrefLang, action }) => (
              <article key={title} className="flex h-full flex-col border border-white/10 bg-[#19161e] px-3 py-8 text-white sm:px-5 lg:px-8 lg:py-12">
                <div className="text-center">
                  <h2 className="font-sans text-lg font-bold leading-tight sm:text-xl lg:text-2xl">{title}</h2>
                  <p className="mt-3 text-base text-violet-300">{audience}</p>
                </div>
                <p className="mt-10 text-base leading-relaxed">{description}</p>
                <div className="mt-7 space-y-5 text-base leading-relaxed">
                  <p><strong>{labels.quantity}:</strong> {quantity}. {details}</p>
                  {facts.map(({ label, value }) => <p key={label}><strong>{label}:</strong> {value}</p>)}
                </div>
                <Link href={href} hrefLang={hrefLang} className="mt-8 self-start font-semibold text-violet-300 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300">
                  {action}
                </Link>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-white/60 min-[602px]:hidden">{labels.swipeHint}</p>
      </div>
    </section>
  );
}
