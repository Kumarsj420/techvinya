"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { firstUses, industries } from "@/lib/beta";
import {
  Field,
  fieldClass,
  Honeypot,
  postForm,
  selectChevron,
  selectClass,
} from "./form-fields";

type Status = "idle" | "sending" | "sent" | "error";

/** The early-access application, sent to the team by email (docs/redesign-plan.md §6). */
export function BetaForm({
  defaultIndustry = "",
}: {
  defaultIndustry?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const done = useRef<HTMLDivElement>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    const failed = await postForm("/api/beta", {
      ...Object.fromEntries(data.entries()),
      firstUses: data.getAll("firstUses"),
    });
    if (failed) {
      setError(failed);
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("sent");
    // Move focus to the confirmation, so keyboard and screen reader users hear it.
    requestAnimationFrame(() => done.current?.focus());
  }

  if (status === "sent") {
    return (
      <div
        ref={done}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-rule bg-panel p-8 outline-none sm:p-10"
      >
        <h2 className="display text-3xl">
          Thanks, we&apos;ve got your application.
        </h2>
        <p className="mt-4 leading-relaxed text-fg-2">
          A person at Tech Vinya reads every application and replies within two
          working days, by email. If your industry isn&apos;t open yet,
          we&apos;ll tell you when it is.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-link underline underline-offset-4"
        >
          Apply for another business
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-rule bg-panel p-6 sm:p-8"
      aria-labelledby="apply-title"
    >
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
            spellCheck={false}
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
            className={fieldClass}
          />
        </Field>

        <Field label="Industry" htmlFor="beta-industry">
          <select
            id="beta-industry"
            name="industry"
            required
            defaultValue={defaultIndustry}
            className={selectClass}
            style={selectChevron}
          >
            <option value="" disabled>
              Choose one
            </option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Country" htmlFor="beta-country">
          <input
            id="beta-country"
            name="country"
            type="text"
            required
            maxLength={80}
            autoComplete="country-name"
            className={fieldClass}
          />
        </Field>

        <Field label="Website" htmlFor="beta-website" optional>
          <input
            id="beta-website"
            name="website"
            type="text"
            inputMode="url"
            maxLength={200}
            autoComplete="url"
            spellCheck={false}
            placeholder="yourbusiness.com"
            className={fieldClass}
          />
        </Field>

        <Field
          label="Phone"
          htmlFor="beta-phone"
          optional
          className="sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]"
        >
          <input
            id="beta-phone"
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            className={fieldClass}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-fg">
            What would you use first?{" "}
            <span className="font-normal text-fg-2">(optional, pick any)</span>
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {firstUses.map((use, i) => (
              <label
                key={use}
                htmlFor={`beta-use-${i}`}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-rule px-3.5 py-2 text-sm hover:border-fg-2 has-[:checked]:border-signal has-[:checked]:bg-signal/5"
              >
                <input
                  id={`beta-use-${i}`}
                  type="checkbox"
                  name="firstUses"
                  value={use}
                  className="size-4 shrink-0 accent-[#00788a]"
                />
                {use}
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          label="Anything else we should know?"
          htmlFor="beta-notes"
          optional
          className="sm:col-span-2"
        >
          <textarea
            id="beta-notes"
            name="notes"
            rows={3}
            maxLength={2000}
            placeholder="How you get customers today, and what takes the most time."
            className={`${fieldClass} resize-y`}
          />
        </Field>

        <label
          htmlFor="beta-consent"
          className="flex cursor-pointer items-start gap-3 text-sm text-fg-2 sm:col-span-2"
        >
          <input
            id="beta-consent"
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-0.5 size-4 shrink-0 accent-[#00788a]"
          />
          <span>
            Email me about my application and early access. We use your details
            only for this; see our{" "}
            <Link
              href="/privacy"
              className="text-link underline underline-offset-2"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="mt-7 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-action px-7 text-sm font-semibold text-on-action hover:opacity-90 aria-disabled:opacity-70 sm:w-auto"
      >
        {status === "sending"
          ? "Sending your application…"
          : "Send application"}
      </button>
    </form>
  );
}
