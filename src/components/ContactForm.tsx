"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Field,
  fieldClass,
  Honeypot,
  postForm,
  selectChevron,
  selectClass,
} from "./form-fields";

export const topics = [
  "Early access",
  "A feature request",
  "Partnering with Tech Vinya",
  "Press or speaking",
  "Something else",
] as const;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    setError("");
    const failed = await postForm(
      "/api/contact",
      Object.fromEntries(new FormData(form).entries()),
    );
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
      <div
        className="rounded-2xl border border-rule bg-panel p-8 sm:p-10"
        role="status"
      >
        <h3 className="display text-2xl">
          Thanks, we&apos;ve got your message.
        </h3>
        <p className="mt-3 leading-relaxed text-fg-2">
          We read every message ourselves and reply within one working day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-link underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative rounded-2xl border border-rule bg-panel p-6 sm:p-8"
    >
      <Honeypot />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Priya Sharma"
            className={fieldClass}
          />
        </Field>

        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="priya@yourbusiness.com"
            className={fieldClass}
          />
        </Field>

        <Field label="Business" htmlFor="company" optional>
          <input
            id="company"
            name="company"
            type="text"
            maxLength={120}
            autoComplete="organization"
            placeholder="Blue Sky Holidays"
            className={fieldClass}
          />
        </Field>

        <Field label="What's it about?" htmlFor="topic">
          <select
            id="topic"
            name="topic"
            required
            defaultValue={defaultTopic}
            className={selectClass}
            style={selectChevron}
          >
            <option value="" disabled>
              Choose one
            </option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Your message" htmlFor="message" className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            minLength={10}
            maxLength={4000}
            placeholder="Tell us a little about your business and what you'd like to ask."
            className={`${fieldClass} resize-y`}
          />
        </Field>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-action px-7 text-sm font-semibold text-on-action hover:opacity-90 aria-disabled:opacity-70"
        >
          {status === "sending" ? "Sending your message…" : "Send message"}
        </button>
        <p className="text-sm text-fg-2">
          Want early access?{" "}
          <Link href="/beta" className="text-link underline underline-offset-2">
            Apply here
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
