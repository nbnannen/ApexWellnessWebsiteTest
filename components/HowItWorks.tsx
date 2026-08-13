import { howItWorksSteps } from "@/lib/site";

export function HowItWorks() {
  return (
    <section className="border-t border-stone/60 px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        How it works.
      </h2>
      <ol className="mt-8 flex flex-col gap-8 sm:grid sm:grid-cols-3 sm:gap-6">
        {howItWorksSteps.map((step) => (
          <li key={step.number} className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-[0.08em] text-teal">
              {step.number}
            </span>
            <h3 className="font-display text-xl text-ink">{step.title}</h3>
            <p className="text-sm leading-relaxed text-ink/75">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
