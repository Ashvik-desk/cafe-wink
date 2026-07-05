"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth/session";
import { reservationStatusSchema } from "@/lib/validation";
import { sendEmail } from "@/lib/email/send";
import { reservationStatusEmail } from "@/lib/email/templates";
import type { ActionState } from "@/types";

const idSchema = z.string().cuid();

async function assertAdmin(): Promise<ActionState | null> {
  const session = await getSession();
  if (!session) {
    return { status: "error", message: "Your session has expired. Please sign in again." };
  }
  return null;
}

export async function updateReservationStatus(
  reservationId: string,
  status: string
): Promise<ActionState> {
  const denied = await assertAdmin();
  if (denied) return denied;

  const parsedId = idSchema.safeParse(reservationId);
  const parsedStatus = reservationStatusSchema.safeParse(status);
  if (!parsedId.success || !parsedStatus.success) {
    return { status: "error", message: "Invalid request." };
  }

  try {
    const reservation = await db.reservation.update({
      where: { id: parsedId.data },
      data: { status: parsedStatus.data },
    });

    if (
      parsedStatus.data === "CONFIRMED" ||
      parsedStatus.data === "CANCELLED" ||
      parsedStatus.data === "REJECTED"
    ) {
      const email = reservationStatusEmail(
        {
          reservationCode: reservation.reservationCode,
          fullName: reservation.fullName,
          email: reservation.email,
          phone: reservation.phone,
          guests: reservation.guests,
          date: reservation.date,
          time: reservation.time,
          seating: reservation.seating,
          occasion: reservation.occasion ?? undefined,
          specialRequests: reservation.specialRequests ?? undefined,
        },
        parsedStatus.data
      );
      await sendEmail({
        to: reservation.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      });
    }

    revalidatePath("/admin");
    revalidatePath("/admin/reservations");
    return { status: "success" };
  } catch {
    return { status: "error", message: "Could not update the reservation." };
  }
}

export async function toggleMessageRead(messageId: string, read: boolean): Promise<ActionState> {
  const denied = await assertAdmin();
  if (denied) return denied;

  const parsedId = idSchema.safeParse(messageId);
  if (!parsedId.success) {
    return { status: "error", message: "Invalid request." };
  }

  try {
    await db.contactMessage.update({ where: { id: parsedId.data }, data: { read } });
    revalidatePath("/admin/messages");
    return { status: "success" };
  } catch {
    return { status: "error", message: "Could not update the message." };
  }
}

export async function deleteMessage(messageId: string): Promise<ActionState> {
  const denied = await assertAdmin();
  if (denied) return denied;

  const parsedId = idSchema.safeParse(messageId);
  if (!parsedId.success) {
    return { status: "error", message: "Invalid request." };
  }

  try {
    await db.contactMessage.delete({ where: { id: parsedId.data } });
    revalidatePath("/admin/messages");
    revalidatePath("/admin");
    return { status: "success" };
  } catch {
    return { status: "error", message: "Could not delete the message." };
  }
}
