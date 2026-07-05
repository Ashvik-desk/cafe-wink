"use server";

import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { newsletterSchema } from "@/lib/validation";
import { clientIp, rateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import type { ActionState } from "@/types";

export async function subscribeToNewsletter(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const ip = await clientIp();
  const limited = rateLimit(
    `newsletter:${ip}`,
    RATE_LIMITS.newsletter.limit,
    RATE_LIMITS.newsletter.windowMs
  );
  if (!limited.ok) {
    return { status: "error", message: "Too many attempts. Please try again in a few minutes." };
  }

  const parsed = newsletterSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const email = parsed.data.email.toLowerCase();

  try {
    await db.newsletterSubscriber.create({ data: { email } });
    return { status: "success" };
  } catch (cause) {
    if (cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === "P2002") {
      return { status: "success" };
    }
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}
