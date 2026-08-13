import type { Campaign } from "@/lib/schema";
import { primaryCtaLabel } from "@/lib/site";
import { TrustBadge } from "@/components/TrustBadge";

export function Hero({ campaign }: { campaign: Campaign }) {
  return (
    <section className="flex min-h-[70svh] flex-col justify-center gap-6 px-5 py-10 sm:min-h-0 sm:py-14 sm:px-8">
      <h1 className="max-w-2xl font-display text-[2.25rem] leading-[1.1] tracking-tight text-ink sm:text-5xl">
        {campaign.hook}
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
        {campaign.subhead}
      </p>
      <div className="flex flex-col items-start gap-4">
        <a
          href="#offer"
          className="inline-flex min-h-14 items-center justify-center rounded-md bg-accent px-8 text-base font-semibold text-accent-text transition-opacity hover:opacity-90"
        >
          {primaryCtaLabel}
        </a>
        <TrustBadge />
      </div>
      {/* Sentinel for StickyMobileCta's IntersectionObserver. */}
      <div id="hero-end" aria-hidden="true" />
    </section>
  );
}
