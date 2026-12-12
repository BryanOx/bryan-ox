import nodemailer from "nodemailer";
import type { ContactValues } from "./validation";

export type SendResult = "sent" | "unconfigured" | "failed";

interface SmtpConfig {
  user: string;
  pass: string;
  to: string;
}

/** Reads SMTP settings from the environment; `null` when any is missing. */
function readSmtpConfig(): SmtpConfig | null {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || user;
  if (!user || !pass || !to) return null;
  return { user, pass, to };
}

/**
 * Sends a contact message through Gmail SMTP using an App Password.
 * Never throws and never logs credentials or message contents.
 */
export async function sendContactEmail(values: ContactValues): Promise<SendResult> {
  const config = readSmtpConfig();
  if (!config) {
    console.warn("[contact] SMTP is not configured; message not sent.");
    return "unconfigured";
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: config.user, pass: config.pass },
  });

  try {
    await transporter.sendMail({
      // Gmail only sends as the authenticated account; the visitor goes in Reply-To.
      from: { name: "Portfolio contact", address: config.user },
      to: config.to,
      replyTo: { name: values.name, address: values.email },
      subject: `Portfolio contact: ${values.name}`,
      text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    });
    return "sent";
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code: unknown }).code)
        : "unknown";
    console.error(`[contact] Failed to send message (code: ${code}).`);
    return "failed";
  }
}
