import { externalLinks, licensedStates } from "@/lib/site";

export function Footer() {
  const statesText =
    licensedStates.length > 0
      ? `Licensed to treat patients in ${licensedStates.join(", ")}.`
      : "TODO(nina): licensed-states list not yet confirmed. This line must list real states before launch.";

  return (
    <footer className="border-t border-stone/60 bg-ink px-5 py-10 text-paper sm:px-8">
      <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a href={externalLinks.termsOfService} className="hover:underline">
          Terms of Service
        </a>
        <a href={externalLinks.legal} className="hover:underline">
          Legal
        </a>
        <a href={externalLinks.pharmacyInfo} className="hover:underline">
          Pharmacy Information
        </a>
        <a href={externalLinks.contact} className="hover:underline">
          Contact
        </a>
        <a
          href={externalLinks.legitScriptVerification}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          LegitScript
        </a>
      </nav>
      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-paper/70">{statesText}</p>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-paper/50">
        Apex Wellness Clinic is a cash-pay practice and does not bill insurance. This page is
        informational and is not a substitute for a one-on-one consultation with a licensed
        provider.
      </p>
    </footer>
  );
}
