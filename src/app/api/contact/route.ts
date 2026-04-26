import { NextRequest } from "next/server";
import { sendEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  const fullName = (body?.fullName ?? "").trim();
  const email = (body?.email ?? "").trim();
  const company = (body?.company ?? "").trim();
  const subject = (body?.subject ?? "").trim();
  const message = (body?.message ?? "").trim();

  if (!fullName || !email || !message) {
    return Response.json(
      { error: "Full name, email, and message are required" },
      { status: 400 }
    );
  }

  try {
    await sendEmail({
      to: "info@tronagro.com",
      subject: subject || "New Contact Message",
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${fullName}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Company:</b> ${company || "-"}</p>
        <p><b>Subject:</b> ${subject || "-"}</p>
        <p><b>Message:</b></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}