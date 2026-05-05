import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/content/site";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const body = await req.json();
  const { name, email, propertyType, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const firstName = name.split(" ")[0];
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await Promise.all([
      resend.emails.send({
        from: `Aligned Website <noreply@alignedassetmgmt.com>`,
        to: site.email,
        replyTo: email,
        subject: `New inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nProperty type: ${propertyType || "Not specified"}\n\n${message}`,
      }),
      resend.emails.send({
        from: `Aligned Asset Management <noreply@alignedassetmgmt.com>`,
        to: email,
        replyTo: site.email,
        subject: "Thanks for reaching out to Aligned",
        text: `Hi ${firstName},\n\nThanks for reaching out. We've got your message and one of us — Eric or Bonny — will be back to you within 48 hours.\n\nIf you'd rather just pick a time directly, here's our calendar: ${site.calendlyUrl}\n\nTalk soon,\nEric & Bonny\nAligned Asset Management\n${site.email}`,
      }),
    ]);

    console.log(`Contact form submission from ${email}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send. Please email us directly at " + site.email },
      { status: 500 }
    );
  }
}
