import { externalLinks } from "@/lib/site";

/**
 * The single above-the-fold trust signal. Text-based rather than the
 * official LegitScript seal graphic, since I don't have that asset —
 * TODO(nina): swap in the real LegitScript embed/seal image if you want
 * the graphic instead of text. The verification link itself is real,
 * pulled from the current site's footer.
 */
export function TrustBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={externalLinks.legitScriptVerification}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm text-ink/80 hover:text-ink ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0 fill-teal"
      >
        <path d="M10 1.5 3 4.3v5.1c0 4.6 3 8.4 7 9.6 4-1.2 7-5 7-9.6V4.3L10 1.5Zm-1.1 12.3L5.6 10.4l1.2-1.2 2.1 2.1 4.3-4.3 1.2 1.2-5.5 5.6Z" />
      </svg>
      <span>LegitScript approved</span>
    </a>
  );
}
