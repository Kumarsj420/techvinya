"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "./Icons";
import {
  Field,
  fieldClass,
  Honeypot,
  postForm,
  selectChevron,
  selectClass,
} from "./form-fields";

export const topics = [
  "Joining the beta",
  "Partnering with TechVinya",
  "Press or speaking",
  "Something else",
] as const;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      <div className="card flex flex-col items-start gap-4 p-8 sm:p-10" role="status">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Check className="size-6" />
        </span>
        <h3 className="display text-2xl text-white">Thanks, that&apos;s landed.</h3>
        <p className="text-muted">
          We read every message ourselves and reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-semibold text-brand hover:text-brand-soft"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card relative p-6 sm:p-8">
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
          {status === "sending" ? "Sending…" : "Send message"}
          {status === "sending" ? null : <ArrowRight />}
        </button>
        <p className="text-xs text-faint">
          Want to join the beta?{" "}
          <Link href="/beta" className="text-brand hover:text-brand-soft">
            Register here
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
