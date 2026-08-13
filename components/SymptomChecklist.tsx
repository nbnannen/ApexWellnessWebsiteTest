import type { Campaign } from "@/lib/schema";

export function SymptomChecklist({ campaign }: { campaign: Campaign }) {
  return (
    <section className="border-t border-stone/60 px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        Does this sound like you.
      </h2>
      <ul className="mt-6 flex max-w-xl flex-col gap-4">
        {campaign.symptoms.map((symptom) => (
          <li key={symptom} className="flex items-start gap-3 text-base text-ink/90">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="mt-1 h-4 w-4 shrink-0 fill-none stroke-teal stroke-2"
            >
              <rect x="1" y="1" width="18" height="18" rx="3" />
            </svg>
            <span>{symptom}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
