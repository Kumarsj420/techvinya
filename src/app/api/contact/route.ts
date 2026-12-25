import { NextResponse } from "next/server";
import {
  emailPattern,
  rateLimited,
  readBody,
  sendToTeam,
  str,
  tooMany,
} from "@/lib/form-mail";
import { site } from "@/lib/site";

export const runtime = "nodejs";

/** A message from the contact form, emailed to the team. */
export async function POST(request: Request) {
  if (rateLimited(request, "contact")) return tooMany();

  const body = await readBody(request);
  if (!body)
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: a real browser leaves this empty.
  if (str(body.company_website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 160);
  const company = str(body.company, 120);
  const topic = str(body.topic, 80);
  const message = str(body.message, 4000);

  const errors: string[] = [];
  if (name.length < 2) errors.push("a name");
  if (!emailPattern.test(email)) errors.push("a valid email address");
  if (message.length < 10) errors.push("a short message");
  if (errors.length)
    return NextResponse.json(
      { error: `Please provide ${errors.join(", ")}.` },
      { status: 400 },
    );

  return sendToTeam({
    form: "contact",
    subject: `New message — ${name}${company ? ` (${company})` : ""}`,
    heading: `New message via ${site.name}`,
    rows: [
      ["Name", name],
      ["Email", email],
      ["Business", company || "—"],
      ["About", topic || "—"],
    ],
    message,
    replyTo: email,
  });
}
