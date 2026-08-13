"use client";

import { useId, useState, type FormEvent } from "react";
import type { Campaign } from "@/lib/schema";
import { primaryCtaLabel, solutionCategories, usStates } from "@/lib/site";

/**
 * PHI boundary: this form collects contact information (name, email,
 * phone, state) and a general, non-clinical interest category only.
 * It is NOT a HIPAA-covered channel. Never add a field here that could
 * constitute PHI — no symptoms, diagnoses, medications, or lab values.
 * If a future request asks for one of those fields, it belongs in the
 * GHL/Spruce patient workflow after intake, not on this landing page.
 */

type Step = "form" | "submitting" | "calendar";

export function OfferBooking({ campaign }: { campaign: Campaign }) {
  const [step, setStep] = useState<Step>("form");
  const formId = useId();

  // STUBBED for Phase 2: no network call yet. Phase 3 replaces this
  // with a POST to /api/lead (see app/api/lead/route.ts), including
  // captured attribution, the state gate check, and error/retry
  // handling per the README's payload shape.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("submitting");
    window.setTimeout(() => setStep("calendar"), 400);
  }

  return (
    <section
      id="offer"
      className="border-t border-stone/60 bg-stone/10 px-5 py-12 sm:px-8 sm:py-16"
    >
      <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
        {campaign.offer.label}
      </h2>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-ink/80">
        {campaign.offer.description}
      </p>

      {step !== "calendar" ? (
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex max-w-md flex-col gap-5"
          aria-busy={step === "submitting"}
        >
          <Field id={`${formId}-firstName`} label="First name" name="firstName" autoComplete="given-name" required />
          <Field id={`${formId}-email`} label="Email" name="email" type="email" autoComplete="email" required />
          <Field id={`${formId}-phone`} label="Phone" name="phone" type="tel" autoComplete="tel" required />

          <div className="flex flex-col gap-2">
            <label htmlFor={`${formId}-state`} className="text-sm font-semibold text-ink">
              State
            </label>
            <select
              id={`${formId}-state`}
              name="state"
              required
              defaultValue=""
              className="min-h-14 rounded-md border border-stone bg-paper px-4 text-base text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              <option value="" disabled>
                Select your state
              </option>
              {usStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-semibold text-ink">What brought you here?</legend>
            {solutionCategories.map((category, index) => (
              <label
                key={category}
                className="flex min-h-14 items-center gap-3 rounded-md border border-stone px-4 text-base text-ink has-checked:border-teal"
              >
                <input
                  type="radio"
                  name="interest"
                  value={category}
                  required
                  defaultChecked={index === 0 && false}
                  className="h-4 w-4 accent-teal"
                />
                {category}
              </label>
            ))}
          </fieldset>

          <button
            type="submit"
            disabled={step === "submitting"}
            className="mt-2 inline-flex min-h-14 items-center justify-center rounded-md bg-accent px-8 text-base font-semibold text-accent-text transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {step === "submitting" ? "One moment…" : primaryCtaLabel}
          </button>
        </form>
      ) : (
        <div className="mt-8 max-w-md rounded-md border border-stone bg-paper p-6">
          <p className="text-sm font-semibold text-ink">
            Calendar step — wired in Phase 3.
          </p>
          <p className="mt-2 text-sm text-ink/70">
            This is where the GHL booking widget lazy-loads, prefilled with the name, email, and
            phone just captured. Nothing is fetched from GHL yet in this build.
          </p>
        </div>
      )}
    </section>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="min-h-14 rounded-md border border-stone bg-paper px-4 text-base text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
      />
    </div>
  );
}
