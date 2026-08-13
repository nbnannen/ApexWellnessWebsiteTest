import { primaryCtaLabel } from "@/lib/site";

export function RepeatedCta() {
  return (
    <section className="border-t border-stone/60 px-5 py-12 text-center sm:px-8 sm:py-16">
      <a
        href="#offer"
        className="inline-flex min-h-14 items-center justify-center rounded-md bg-accent px-8 text-base font-semibold text-accent-text transition-opacity hover:opacity-90"
      >
        {primaryCtaLabel}
      </a>
    </section>
  );
}
