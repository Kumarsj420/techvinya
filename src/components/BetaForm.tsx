"use client";

import Link from "next/link";
import { useState } from "react";
import { businessTypes, interests } from "@/lib/beta";
import { launch } from "@/lib/site";
import { ArrowRight, Check } from "./Icons";
import { Field, fieldClass, Honeypot, postForm, selectChevron, selectClass } from "./form-fields";

type Status = "idle" | "sending" | "sent" | "error";

/** Registration for the Tech Vinya beta, sent to the team by email. */
export function BetaForm({ defaultType = "" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    const failed = await postForm("/api/beta", {
      ...Object.fromEntries(data.entries()),
      interests: data.getAll("interests"),
    });
    if (failed) {
      setError(failed);
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="card card-lit flex flex-col items-start gap-4 p-8 sm:p-10" role="status">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Check className="size-6" />
        </span>
        <h3 className="display text-2xl text-white">You&apos;re on the list.</h3>
        <p className="text-muted">
          Thank you for registering. We&apos;ll be in touch before {launch.label} with your early
          access and your early-registration discount. Keep an eye on your inbox.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-semibold text-brand hover:text-brand-soft"
        >
          Register another business
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card card-lit relative p-6 sm:p-8">
      <Honeypot />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="beta-name">
          <input
            id="beta-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Priya Sharma"
            className={fieldClass}
          />
        </Field>

        <Field label="Email" htmlFor="beta-email">
          <input
            id="beta-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="priya@yourbusiness.com"
            className={fieldClass}
          />
        </Field>

        <Field label="Business name" htmlFor="beta-business">
          <input
            id="beta-business"
            name="business"
            type="text"
            required
            maxLength={120}
            autoComplete="organization"
            placeholder="Blue Sky Holidays"
            className={fieldClass}
          />
        </Field>

        <Field label="Kind of business" htmlFor="beta-type">
          <select
            id="beta-type"
            name="businessType"
            required
            defaultValue={defaultType}
            className={selectClass}
            style={selectChevron}
          >
            <option value="" disabled>
              Choose one
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="City" htmlFor="beta-city" optional>
          <input
            id="beta-city"
            name="city"
            type="text"
            maxLength={120}
            autoComplete="address-level2"
            placeholder="Shimla"
            className={fieldClass}
          />
        </Field>

        <Field label="Phone or WhatsApp" htmlFor="beta-phone" optional>
          <input
            id="beta-phone"
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={fieldClass}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="mb-3 text-sm font-medium text-body">
            What would help your business most?{" "}
            <span className="ml-1 text-xs text-faint">optional, pick any</span>
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {interests.map((interest, i) => (
              <label
                key={interest}
                htmlFor={`beta-interest-${i}`}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line bg-ink/40 px-4 py-2.5 text-sm text-body transition hover:border-brand/40 has-[:checked]:border-brand/60 has-[:checked]:bg-brand/8"
              >
                <input
                  id={`beta-interest-${i}`}
                  type="checkbox"
                  name="interests"
                  value={interest}
                  className="size-4 shrink-0 accent-[#01fff6]"
                />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          label="Anything you'd like us to know?"
          htmlFor="beta-notes"
          optional
          className="sm:col-span-2"
        >
          <textarea
            id="beta-notes"
            name="notes"
            rows={3}
            maxLength={2000}
            placeholder="How you get customers today, what takes the most time, what your website is missing."
            className={`${fieldClass} resize-y`}
          />
        </Field>

        <label
          htmlFor="beta-consent"
          className="flex cursor-pointer items-start gap-3 text-sm text-muted sm:col-span-2"
        >
          <input
            id="beta-consent"
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-0.5 size-4 shrink-0 accent-[#01fff6]"
          />
          <span>
            Email me about the Tech Vinya beta and launch. We use your details only for this; see our{" "}
            <Link href="/privacy" className="text-brand hover:text-brand-soft">
              privacy policy
            </Link>
            .
          </span>
        </label>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Registering…" : "Register for the beta"}
          {status === "sending" ? null : <ArrowRight />}
        </button>
        <p className="text-xs text-faint">Early registrants get a big launch discount.</p>
      </div>
    </form>
  );
}
