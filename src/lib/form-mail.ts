import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";

/**
 * What the site's forms share: a best-effort rate limit, input clean-up, and sending the
 * submission to the team by email (Resend). Without RESEND_API_KEY (local dev, previews) the
 * submission is logged instead, so the forms stay testable end to end.
 */

const MAX_PER_WINDOW = 5;
const WINDOW_MS = 10 * 60 * 1000;

/**
 * Best-effort in-memory rate limit. Enough to stop a naive bot on a single
 * instance; swap for Upstash/Redis if the site is ever scaled horizontally.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

function sweep(now: number) {
  for (const [key, entry] of hits) {
    if (now > entry.resetAt) hits.delete(key);
  }
}

/** True when this client has sent too many forms of this kind recently. */
export function rateLimited(request: Request, form: string) {
  const now = Date.now();
  sweep(now);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const key = `${form}:${ip}`;
  const entry = hits.get(key);
  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** A trimmed string of at most `max` characters, or "" for anything else. */
export function str(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const FAILED = "We couldn't send that right now. Please email us directly.";

/** Emails a submission to the team; answers the browser with the outcome. */
export async function sendToTeam({
  form,
  subject,
  heading,
  rows,
  message,
  replyTo,
}: {
  form: string;
  subject: string;
  heading: string;
  rows: [string, string][];
  message?: string;
  replyTo: string;
}) {
  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6;color:#0f172a">
      <h2 style="margin:0 0 16px">${escapeHtml(heading)}</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#64748b">${escapeHtml(label)}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      ${
        message
          ? `<h3 style="margin:24px 0 8px">Message</h3><p style="white-space:pre-wrap;font-size:14px">${escapeHtml(message)}</p>`
          : ""
      }
    </div>
  `;
  const text = `${rows.map(([l, v]) => `${l}: ${v}`).join("\n")}${
    message ? `\n\nMessage:\n${message}` : ""
  }`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(`[${form}] ${subject}\n`, {
      ...Object.fromEntries(rows),
      message,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ??
        `${site.name} <onboarding@resend.dev>`,
      to: (process.env.CONTACT_TO_EMAIL ?? site.email)
        .split(",")
        .map((s) => s.trim()),
      replyTo,
      subject,
      html,
      text,
    });
    if (error) {
      console.error(`[${form}] resend error`, error);
      return NextResponse.json({ error: FAILED }, { status: 502 });
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error(`[${form}] unexpected error`, err);
    return NextResponse.json({ error: FAILED }, { status: 500 });
  }
}

export const tooMany = () =>
  NextResponse.json(
    { error: "Too many submissions. Please try again in a few minutes." },
    { status: 429 },
  );

export async function readBody(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}
