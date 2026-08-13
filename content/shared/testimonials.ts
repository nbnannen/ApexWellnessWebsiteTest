/**
 * Shared testimonial registry. Campaign configs reference testimonials by
 * ID (see socialProof in lib/schema.ts) rather than inlining quotes, so
 * the same real testimonial can be reused across multiple campaign pages
 * and so a campaign referencing a typo'd or retired ID fails the build
 * instead of shipping silently.
 *
 * Compliance, not optional: testimonials must be real, attributed by
 * first name + last initial, and carry the results-vary disclosure.
 * Never invent a quote, a name, or a specific outcome here.
 */

export interface Testimonial {
  id: string;
  name: string; // "First L." format
  audience: "male" | "female";
  quote: string;
  detail?: string; // e.g. "Patient since 2023" — factual, not a specific clinical outcome
}

export const testimonials = {
  // TODO(nina): every entry below is a placeholder. Replace with real,
  // attributable testimonials before launch. Do not ship placeholder
  // copy as if it were a real patient quote.
  "todo-placeholder-male-1": {
    id: "todo-placeholder-male-1",
    name: "TODO(nina): First L.",
    audience: "male",
    quote: "TODO(nina): replace with a real, attributed testimonial.",
    detail: "TODO(nina): e.g. patient since year, results vary disclosure",
  },
  "todo-placeholder-female-1": {
    id: "todo-placeholder-female-1",
    name: "TODO(nina): First L.",
    audience: "female",
    quote: "TODO(nina): replace with a real, attributed testimonial.",
    detail: "TODO(nina): e.g. patient since year, results vary disclosure",
  },
} as const satisfies Record<string, Testimonial>;

export type TestimonialId = keyof typeof testimonials;
