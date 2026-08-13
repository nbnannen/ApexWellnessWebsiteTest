import { defineCampaign } from "@/lib/schema";
import { externalLinks } from "@/lib/site";

/**
 * READY — example / reference campaign.
 *
 * This file exists to prove the schema end to end, not as launch-ready
 * copy. Every TODO(nina) below is a fact I could not verify (the source
 * post's exact hook, its audience, real testimonials, a real GHL
 * calendar ID, the licensed-states list, a specific store deep link).
 * See the Phase 1 checkpoint message for the full list.
 *
 * To add a new keyword: copy this file to content/campaigns/[slug].ts,
 * fill in every field, change the slug and keyword, and it ships. No
 * component changes required.
 */
export default defineCampaign({
  slug: "ready",
  keyword: "READY",
  // TODO(nina): confirm which Instagram/TikTok channel (men's or
  // women's) READY's source post ran on. Defaulting to "all" since the
  // keyword table didn't specify — this renders the neutral shared-teal
  // track rather than a gendered accent.
  audience: "all",

  // TODO(nina): replace with the exact hook/promise from the source
  // post. This must mirror it word for word, not paraphrase it.
  hook: "Tired of feeling tired. Get a baseline before you guess.",
  subhead:
    "If your energy, sleep, and mood have quietly gotten worse and you do not know why, a lab panel gives you an actual answer instead of another guess.",

  // TODO(nina): confirm these against the real source post's angle.
  // Written generically (fatigue, sleep, mood) since the post content
  // was not specified.
  symptoms: [
    "You are tired most days, even after a full night of sleep.",
    "Your motivation and focus are lower than they used to be.",
    "Your mood dips for no clear reason.",
    "You have noticed changes in weight, strength, or libido.",
    "You have never actually had your hormones tested.",
  ],

  proofPoints: [
    "LegitScript approved.",
    "In practice since 2021.",
    "Every panel is reviewed by a licensed provider before you get your protocol.",
  ],

  objections: [
    {
      question: "How much does this cost?",
      answer:
        "The baseline consult is free. Lab panels start at $169. You see every price before you pay for anything.",
    },
    {
      question: "Do you take insurance?",
      answer:
        "No. Apex is cash-pay only. There is no insurance billing, no prior authorization, and no surprise bill.",
    },
    {
      question: "Is this actually legitimate?",
      answer:
        "Apex is LegitScript approved and has been operating since 2021. Every protocol is reviewed and prescribed by a licensed provider.",
    },
    {
      question: "Do I have to come in to an office?",
      answer:
        "No. The entire process is virtual. Labs and any medication ship to your door.",
    },
    {
      question: "What if I am not in an eligible state?",
      answer:
        // TODO(nina): confirm the real licensed-states list. This copy
        // must not name states until that list is confirmed.
        "Apex currently treats patients in a limited number of states. If you are outside that area, tell us and we will let you know when we open near you.",
    },
    {
      question: "What happens on the call?",
      answer:
        "A wellness specialist reviews your goals and history, explains how the lab and protocol process works, and answers your questions. Nothing is prescribed on this call.",
    },
  ],

  offer: {
    label: "Free baseline consult",
    description:
      "Talk to a wellness specialist, then get a lab panel reviewed by a licensed provider before any protocol is built.",
    // price omitted: the consult is free
    // TODO(nina): real GHL calendar ID for this offer. Placeholder will
    // not resolve to a real booking widget.
    calendarId: "TODO_CALENDAR_ID_READY",
  },

  // TODO(nina): swap for real, attributed testimonials once provided.
  // See content/shared/testimonials.ts.
  socialProof: ["todo-placeholder-male-1", "todo-placeholder-female-1"],

  secondaryCta: {
    label: "Or order labs on your own",
    // Audience is "all" here, so this points at the neutral store
    // gateway rather than a gendered lab deep link. Male/female
    // campaigns should use externalLinks.storeLabsMale/Female instead.
    href: externalLinks.storeGateway,
    kind: "labs",
  },

  seo: {
    title: "Get a baseline before you guess | Apex Wellness",
    description:
      "Book a free consult with a licensed wellness specialist and find out what is actually going on before you try anything else.",
    noindex: true,
  },
});
