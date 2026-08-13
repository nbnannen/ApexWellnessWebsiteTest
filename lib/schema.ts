import { z } from "zod";
import { testimonials, type TestimonialId } from "@/content/shared/testimonials";

/**
 * Campaign config schema. Every file in content/campaigns/*.ts is parsed
 * against this at build time (see the .parse() call each config file
 * makes on export, and the aggregate check in generateStaticParams).
 * A malformed entry throws and fails the build — it does not ship.
 *
 * Adding a new ManyChat keyword should never require touching this file.
 * If a change here is required to support a new campaign, the schema was
 * too narrow, not the campaign too unusual.
 */

const testimonialIds = Object.keys(testimonials) as [TestimonialId, ...TestimonialId[]];

const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const audienceSchema = z.enum(["male", "female", "all"]);

const objectionSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const offerSchema = z.object({
  label: z.string().min(1), // e.g. "Free baseline consult"
  description: z.string().min(1),
  price: z.number().nonnegative().optional(), // omit for free offers
  calendarId: z.string().min(1), // GHL calendar ID, see /widget/booking/[calendarId]
});

const secondaryCtaSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
  kind: z.enum(["labs", "store", "leadMagnet"]),
});

const seoSchema = z.object({
  title: z.string().min(1).max(70),
  description: z.string().min(1).max(160),
  noindex: z.boolean().default(true),
});

export const campaignSchema = z.object({
  slug: z
    .string()
    .regex(slugPattern, "slug must be lowercase, kebab-case (a-z, 0-9, hyphens)"),
  keyword: z
    .string()
    .regex(/^[A-Z0-9]+$/, "keyword must be the exact uppercase ManyChat trigger word"),
  audience: audienceSchema,
  hook: z.string().min(1).max(120),
  subhead: z.string().min(1).max(280),
  symptoms: z.array(z.string().min(1)).min(3, "need at least 3 symptoms for the self-identification checklist"),
  proofPoints: z.array(z.string().min(1)).min(1),
  objections: z
    .array(objectionSchema)
    .min(4, "FAQ should cover at minimum: cost, legitimacy, state eligibility, what happens on the call"),
  offer: offerSchema,
  socialProof: z
    .array(z.enum(testimonialIds))
    .min(2, "need at least 2 testimonials, see content/shared/testimonials.ts"),
  secondaryCta: secondaryCtaSchema.optional(),
  seo: seoSchema,
});

export type Campaign = z.infer<typeof campaignSchema>;

/**
 * Parses and returns a campaign config, throwing a readable error on
 * failure. Call this at the bottom of every content/campaigns/*.ts file
 * so a bad config fails `next build`, not the live page.
 */
export function defineCampaign(input: unknown): Campaign {
  const result = campaignSchema.safeParse(input);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `Invalid campaign config:\n${issues}\n\nFix the fields above in the campaign's content/campaigns/*.ts file.`,
    );
  }
  return result.data;
}
