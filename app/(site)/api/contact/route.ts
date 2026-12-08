import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import config from "@payload-config";
import { getPayload } from "payload";
import { parseContactData, type ContactData } from "@/lib/contact-validation";

const TO_EMAIL = "maxlinzhe@gmail.com";

/* Every submission is also stored as a CRM inquiry so leads survive a mail outage. */
async function saveInquiry(data: ContactData) {
  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "inquiries",
      overrideAccess: true,
      data: {
        name: data.name,
        company: data.company,
        email: data.email,
        whatsapp: data.whatsapp,
        country: data.country,
        productType: data.productType,
        quantity: data.quantity,
        message: data.message,
        source: "website",
        status: "new",
        receivedAt: new Date().toISOString(),
      },
    });
    return true;
  } catch (err) {
    console.error("[contact] Failed to save inquiry:", err);
    return false;
  }
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The site is built for the US, UK, EU, Canada and Australia - that is where the
   import guides, sizing, duty terms and case work point. Inquiries from elsewhere
   are still answered; they are just tagged so they do not sit in the same queue
   as the markets being built for. Country values are the display names produced
   by the picker, so match on those. */
const PRIORITY_MARKETS = new Set(
  [
    "United States", "United Kingdom", "Canada", "Australia",
    "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czechia", "Denmark",
    "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Ireland",
    "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Netherlands", "Poland",
    "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden",
  ].map((name) => name.toLowerCase()),
);

function marketTier(country: string): "Priority market" | "Other market" {
  return PRIORITY_MARKETS.has(country.trim().toLowerCase()) ? "Priority market" : "Other market";
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const data = parseContactData(body);
  if (!data) {
    return NextResponse.json({ error: "Please check your name, email, country, message, and field lengths." }, { status: 400 });
  }
  const { name, company, email, whatsapp, country, productType, quantity, message } = data;
  const saved = await saveInquiry(data);

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailPass) {
    console.error("[contact] Email service is not configured.");
    if (saved) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Email service not configured" }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Company", company || "—"],
    ["Email", email],
    ["WhatsApp", whatsapp || "—"],
    ["Country", country || "—"],
    ["Market", marketTier(country)],
    ["Product Type", productType || "—"],
    ["Quantity", quantity || "—"],
  ];

  const html = `
    <h2 style="font-family:sans-serif">New inquiry from mulangapparel.com</h2>
    <table style="font-family:sans-serif; font-size:14px; border-collapse:collapse;">
      ${rows.map(([k, v]) => `
        <tr>
          <td style="padding:4px 12px 4px 0; color:#666; vertical-align:top;">${escapeHtml(k)}</td>
          <td style="padding:4px 0;">${escapeHtml(v)}</td>
        </tr>`).join("")}
    </table>
    <p style="font-family:sans-serif; font-size:14px; color:#666; margin-top:16px;">Message</p>
    <p style="font-family:sans-serif; font-size:14px; white-space:pre-wrap;">${escapeHtml(message)}</p>
  `;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailPass },
    });

    await transporter.sendMail({
      from: `Mulang Apparel Inquiries <${gmailUser}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `[${marketTier(country)}] New inquiry from ${name}${company ? ` (${company})` : ""}`,
      html,
    });
  } catch (err) {
    console.error("[contact] Failed to send via Gmail:", err);
    if (saved) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
