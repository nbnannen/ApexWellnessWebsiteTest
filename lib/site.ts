/**
 * Site-wide constants: fixed copy and real external URLs that are not
 * per-campaign. Pulled from apexwellclinic.com's own live markup where
 * noted, not guessed. Anything not verifiable is a flagged TODO(nina).
 */

export const externalLinks = {
  mainSite: "https://apexwellclinic.com",
  termsOfService: "https://apexwellclinic.com/terms-of-service",
  legal: "https://apexwellclinic.com/legal-page", // privacy/legal, real link scraped from site nav
  pharmacyInfo: "https://apexwellclinic.com/pharmacy-info",
  contact: "https://apexwellclinic.com/contact",
  legitScriptVerification:
    "https://www.legitscript.com/websites/?checker_keywords=apexwellclinic.com",
  storeGateway: "https://apexwellclinic.com/store-gateway",
  storeLabsMale: "https://shop.apexwellclinic.com/m-start-with-labs/",
  storeLabsFemale: "https://shop.apexwellclinic.com/f-start-with-labs/",
} as const;

// TODO(nina): confirm real phone number for the tel: fallback link used
// when the booking widget or webhook fails (see Phase 3).
export const contactPhone = "TODO(nina): confirm clinic phone number";

// TODO(nina): confirm the exact licensed-states list. Placeholder is
// empty on purpose so the state gate defaults to "not eligible" rather
// than silently claiming coverage somewhere Apex isn't licensed.
export const licensedStates: string[] = [];

// The one button label for the entire booking flow: hero CTA, sticky
// bar, repeated CTA, and the step-1 form submit all use this exact
// string, so the visitor never sees the action rename mid-flow.
export const primaryCtaLabel = "Book my consult";

export const solutionCategories = [
  "Optimized Hormones",
  "Medically Guided Weight Loss",
  "Longevity + Recovery",
  "Cognitive + Mood Optimization",
] as const;

export const howItWorksSteps = [
  {
    number: "01",
    title: "Labs",
    description: "You get a lab panel shipped to your door and complete it on your own schedule.",
  },
  {
    number: "02",
    title: "Provider review",
    description: "A licensed provider reviews your results and history, then builds your protocol.",
  },
  {
    number: "03",
    title: "Shipped to your door",
    description: "Your protocol ships directly to you. No pharmacy visit, no waiting room.",
  },
] as const;

// All US states, for the lead form's state dropdown. This is the full
// list for the input itself — licensedStates above (not this) drives
// the eligibility gate.
export const usStates = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
] as const;
