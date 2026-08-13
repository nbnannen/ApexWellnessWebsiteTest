/**
 * Design tokens. Single source of truth for color, type, and spacing.
 * Do not hardcode hex values, font names, or size scales anywhere else.
 * app/globals.css mirrors these as CSS custom properties for Tailwind's
 * @theme layer — if you change a value, change it here first.
 *
 * Provenance:
 *   [VERIFIED]  extracted from apexwellclinic.com's live CSS (rgba values
 *               in the rendered Showit stylesheet), so the hex itself is real.
 *   [INFERRED]  the hex is real (extracted the same way) but which role it
 *               plays here (e.g. "male track accent") is my judgment call,
 *               not something stated on the site. Confirm or correct.
 *   [GUESS]     no source data existed; placeholder pending your input.
 */

export const color = {
  // Shared across both audience tracks — the connective brand layer.
  ink: "#1C2120", // [VERIFIED] primary text, dark surfaces
  paper: "#FBF9EF", // [VERIFIED] page background
  teal: "#467381", // [VERIFIED] primary brand color, most-used on the live site. CTAs, links, primary badges.
  tealDark: "#1C2120", // reserved alias, see ink
  stone: "#C6C2B4", // [VERIFIED] muted surfaces, dividers, disabled states

  // Track-specific accents. Both hexes are real, pulled from the live
  // site's CSS. Which one belongs to which audience track is a guess —
  // gold appeared far more often (4x) than plum (2x), and plum reads
  // warmer/more expressive, so I assigned it to the female track. Flag
  // if the site's actual usage was different.
  accentMale: "#BC9C22", // [INFERRED] gold
  accentFemale: "#9B3D7C", // [INFERRED] plum
} as const;

export const track = {
  male: {
    accent: color.accentMale,
    accentText: color.ink,
  },
  female: {
    accent: color.accentFemale,
    accentText: color.paper,
  },
  // Used when audience is 'all' — defaults to the shared teal, no
  // gendered accent.
  all: {
    accent: color.teal,
    accentText: color.paper,
  },
} as const;

export type AudienceTrack = keyof typeof track;

/**
 * Anton: display face. Bold, condensed, high-contrast grotesque. Carries
 * the one-sentence hooks and section headers without needing size to do
 * all the work, which matters on a 320px viewport. Already loaded on the
 * main site (fonts.googleapis.com/css2?family=Anton), so this track reads
 * as a continuation of it rather than a rebrand.
 *
 * DM Sans: body and UI face. Geometric humanist sans, legible at small
 * sizes, wide weight range (300/400/700 already loaded on the main site).
 * Chosen over Anton-only because a display face at body size hurts
 * readability on symptom lists and FAQ copy, which is most of the page.
 *
 * IBM Plex Mono: numerals and labels only (step markers, prices, eyebrow
 * tags). A monospace face reads as clinical/data-driven rather than
 * decorative, which reinforces "lab-driven, not guesswork" without adding
 * another display face. Also already loaded on the main site.
 */
export const font = {
  display: "var(--font-anton)",
  body: "var(--font-dm-sans)",
  mono: "var(--font-ibm-plex-mono)",
} as const;

// One shared type scale for both tracks. Mobile-first: these are the
// base (< 640px) sizes; components apply sm:/md: variants on top.
export const type = {
  hook: { size: "2.25rem", lineHeight: "1.1", tracking: "-0.01em" }, // hero headline
  h2: { size: "1.75rem", lineHeight: "1.15", tracking: "-0.01em" },
  h3: { size: "1.25rem", lineHeight: "1.25", tracking: "0" },
  body: { size: "1rem", lineHeight: "1.6", tracking: "0" },
  bodySmall: { size: "0.875rem", lineHeight: "1.55", tracking: "0" },
  label: { size: "0.75rem", lineHeight: "1.3", tracking: "0.08em" }, // mono, uppercase eyebrows
} as const;

// One spacing/rhythm scale. Section vertical padding, in rem, mobile
// then desktop.
export const space = {
  sectionY: { mobile: "3rem", desktop: "5rem" },
  stackGap: { mobile: "1.5rem", desktop: "2rem" },
  stickyBarHeight: "4.25rem",
} as const;

export const radius = {
  sm: "0.25rem",
  md: "0.5rem",
  full: "9999px",
} as const;
