"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { cafeInbox, sendEmail } from "@/lib/email/send";
import {
  contactCafeEmail,
  contactCustomerEmail,
  type ContactEmailData,
} from "@/lib/email/templates";
import { clientIp, rateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import type { ActionState } from "@/types";

export async function sendContactMessage(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const ip = await clientIp();
  const limited = rateLimit(
    `contact:${ip}`,
    RATE_LIMITS.contact.limit,
    RATE_LIMITS.contact.windowMs
  );
  if (!limited.ok) {
    return {
      status: "error",
      message: "Too many messages in a short time. Please wait a few minutes and try again.",
    };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fill in your name, a valid email, and a message.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const input = parsed.data;

  try {
    const saved = await db.contactMessage.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        subject: input.subject,
        message: input.message,
      },
    });

    const emailData: ContactEmailData = {
      name: saved.name,
      email: saved.email,
      phone: saved.phone ?? undefined,
      subject: saved.subject,
      message: saved.message,
      submittedAt: saved.createdAt,
    };

    const cafe = contactCafeEmail(emailData);
    const customer = contactCustomerEmail(emailData);
    await Promise.allSettled([
      sendEmail({
        to: cafeInbox(),
        subject: cafe.subject,
        html: cafe.html,
        text: cafe.text,
        replyTo: saved.email,
      }),
      sendEmail({
        to: saved.email,
        subject: customer.subject,
        html: customer.html,
        text: customer.text,
      }),
    ]);

    return { status: "success" };
  } catch {
    return {
      status: "error",
      message: "Something went wrong while sending your message. Please try again or call us.",
    };
  }
}
