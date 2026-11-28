import { NextResponse } from "next/server";
import { toContactValues, validateContact } from "../../lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const values = toContactValues(body);
  const errors = validateContact(values);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // TODO: plug in an email / CRM service (Resend, Nodemailer, Formspree...).
  console.info("[contact] new message from", values.email);

  return NextResponse.json({ ok: true });
}
