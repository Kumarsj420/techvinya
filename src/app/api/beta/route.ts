import { NextResponse } from "next/server";
import {
  emailPattern,
  rateLimited,
  readBody,
  sendToTeam,
  str,
  tooMany,
} from "@/lib/form-mail";
import { businessTypes, interests } from "@/lib/beta";

export const runtime = "nodejs";

/** A beta registration: emailed to the team, who reply before launch. */
export async function POST(request: Request) {
  if (rateLimited(request, "beta")) return tooMany();

  const body = await readBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: a real browser leaves this empty.
  if (str(body.company_website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 160);
  const business = str(body.business, 120);
  const type = str(body.businessType, 80);
  const city = str(body.city, 120);
  const phone = str(body.phone, 40);
  const notes = str(body.notes, 2000);
  const wanted = (Array.isArray(body.interests) ? body.interests : [body.interests])
    .map((value) => str(value, 80))
    .filter((value) => (interests as readonly string[]).includes(value));
  const consent = body.consent === "yes" || body.consent === true;

  const errors: string[] = [];
  if (name.length < 2) errors.push("your name");
  if (!emailPattern.test(email)) errors.push("a valid email address");
  if (business.length < 2) errors.push("your business's name");
  if (!(businessTypes as readonly string[]).includes(type)) errors.push("what kind of business it is");
  if (!consent) errors.push("your agreement to hear from us about the beta");
  if (errors.length)
    return NextResponse.json({ error: `Please add ${errors.join(", ")}.` }, { status: 400 });

  return sendToTeam({
    form: "beta",
    subject: `Beta registration — ${business} (${type})`,
    heading: "New beta registration",
    rows: [
      ["Name", name],
      ["Email", email],
      ["Business", business],
      ["Kind of business", type],
      ["City", city || "—"],
      ["Phone or WhatsApp", phone || "—"],
      ["Interested in", wanted.join(", ") || "—"],
      ["Registered", new Date().toISOString()],
    ],
    ...(notes ? { message: notes } : {}),
    replyTo: email,
  });
}
