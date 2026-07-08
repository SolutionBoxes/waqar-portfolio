import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getContent } from "@/lib/content";

export async function POST(request: NextRequest) {
  const { name, email, projectType, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Add RESEND_API_KEY in the project settings." },
      { status: 500 }
    );
  }

  const content = await getContent();
  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Waqarfolio Contact Form <onboarding@resend.dev>",
      to: content.siteConfig.inquiryEmail || content.siteConfig.email,
      replyTo: email,
      subject: `New website inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${projectType || "Not specified"}\n\nMessage:\n${message}`,
    });
  } catch {
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
