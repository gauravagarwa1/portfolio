import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, botField } = body;

    if (botField) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== "string" || subject.trim().length < 3) {
      return NextResponse.json(
        { error: "Please provide a subject (at least 3 characters)." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please write a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !receiver || !sender) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured on this deployment yet. Please use the direct email link on this page.",
        },
        { status: 503 }
      );
    }

    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [receiver],
        reply_to: email.trim(),
        subject: `Portfolio contact: ${subject.trim()}`,
        text: [
          `Name: ${name.trim()}`,
          `Email: ${email.trim()}`,
          `Subject: ${subject.trim()}`,
          "",
          message.trim(),
        ].join("\n"),
      }),
    });

    if (!providerResponse.ok) {
      const providerError = await providerResponse.text();
      console.error("Email provider rejected portfolio contact:", providerError);
      return NextResponse.json(
        { error: "The email provider could not accept the message. Please use the direct email link." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your email was sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact submission:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please use the direct email link or try again." },
      { status: 500 }
    );
  }
}
