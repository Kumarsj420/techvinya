import { NextResponse } from "next/server";
import {
  emailPattern,
  rateLimited,
  readBody,
  sendToTeam,
  str,
  tooMany,
} from "@/lib/form-mail";
import { firstUses, industries } from "@/lib/beta";

export const runtime = "nodejs";

/** An early-access application: emailed to the team, and a person replies within two working days. */
export async function POST(request: Request) {
  if (rateLimited(request, "beta")) return tooMany();

  const body = await readBody(request);
  if (!body)
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: a real browser leaves this empty.
  if (str(body.company_website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 160);
  const business = str(body.business, 120);
  const type = str(body.industry, 80);
  const website = str(body.website, 200);
  const country = str(body.country, 80);
  const phone = str(body.phone, 40);
  const notes = str(body.notes, 2000);
  const wanted = (
    Array.isArray(body.firstUses) ? body.firstUses : [body.firstUses]
  )
    .map((value) => str(value, 80))
    .filter((value) => (firstUses as readonly string[]).includes(value));
  const consent = body.consent === "yes" || body.consent === true;

  const errors: string[] = [];
  if (name.length < 2) errors.push("your name");
  if (!emailPattern.test(email)) errors.push("a valid email address");
  if (business.length < 2) errors.push("your business's name");
  if (!(industries as readonly string[]).includes(type))
    errors.push("your industry");
  if (country.length < 2) errors.push("your country");
  if (!consent)
    errors.push("your agreement to hear from us about early access");
  if (errors.length)
    return NextResponse.json(
      { error: `Please add ${errors.join(", ")}.` },
      { status: 400 },
    );

  return sendToTeam({
    form: "beta",
    subject: `Early access application: ${business} (${type})`,
    heading: "New early access application",
    rows: [
      ["Name", name],
      ["Email", email],
      ["Business", business],
      ["Industry", type],
      ["Website", website || "—"],
      ["Country", country],
      ["Phone", phone || "—"],
      ["Would use first", wanted.join(", ") || "—"],
      ["Applied", new Date().toISOString()],
    ],
    ...(notes ? { message: notes } : {}),
    replyTo: email,
  });
}
