import type { Campaign } from "@/lib/schema";
import { testimonials } from "@/content/shared/testimonials";

export function ProofSection({ campaign }: { campaign: Campaign }) {
  const items = campaign.socialProof.map((id) => testimonials[id]);

  return (
    <section className="border-t border-stone/60 px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        Real patients, on record.
      </h2>
      <div className="mt-8 flex flex-col gap-6 sm:grid sm:grid-cols-2 sm:gap-6">
        {items.map((t) => (
          <figure key={t.id} className="rounded-md border border-stone/60 p-6">
            <blockquote className="text-base leading-relaxed text-ink/90">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink">
              {t.name}
              {t.detail ? (
                <span className="block font-normal text-ink/60">{t.detail}</span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-xs text-ink/50">
        Individual results vary. Testimonials reflect one patient&apos;s experience and are not a
        guarantee of outcome.
      </p>
    </section>
  );
}
