import "server-only";
import { Resend } from "resend";
import { SITE } from "@/constants/site";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface SendEmailResult {
  sent: boolean;
  error?: string;
}

let resendClient: Resend | null = null;

function getClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export function cafeInbox(): string {
  return process.env.CAFE_INBOX ?? SITE.email;
}

export async function sendEmail(options: SendEmailOptions): Promise<SendEmailResult> {
  const client = getClient();
  if (!client) {
    return { sent: false, error: "RESEND_API_KEY is not configured" };
  }
  const from = process.env.EMAIL_FROM ?? `Café Wink <onboarding@resend.dev>`;
  try {
    const { error } = await client.emails.send({
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      replyTo: options.replyTo,
    });
    if (error) {
      return { sent: false, error: error.message };
    }
    return { sent: true };
  } catch (cause) {
    return { sent: false, error: cause instanceof Error ? cause.message : "Unknown email error" };
  }
}
