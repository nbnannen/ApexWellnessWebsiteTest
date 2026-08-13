import type { Campaign } from "@/lib/schema";

export function FaqSection({ campaign }: { campaign: Campaign }) {
  return (
    <section className="border-t border-stone/60 px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        Questions before you book.
      </h2>
      <dl className="mt-8 flex flex-col divide-y divide-stone/60">
        {campaign.objections.map((item) => (
          <div key={item.question} className="py-5">
            <dt className="text-base font-semibold text-ink">{item.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink/75">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
