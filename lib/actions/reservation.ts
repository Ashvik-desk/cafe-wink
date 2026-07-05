"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { reservationSchema } from "@/lib/validation";
import { generateReservationCode } from "@/lib/reservation-code";
import { cafeInbox, sendEmail } from "@/lib/email/send";
import {
  reservationCafeEmail,
  reservationCustomerEmail,
  type ReservationEmailData,
} from "@/lib/email/templates";
import { clientIp, rateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { formatDateLabel, formatTimeLabel } from "@/lib/utils";
import type { ActionState } from "@/types";

export interface ReservationConfirmation {
  code: string;
  firstName: string;
  fullName: string;
  guests: number;
  dateLabel: string;
  timeLabel: string;
  seating: "INDOOR" | "OUTDOOR";
}

export interface ReservationActionState extends ActionState {
  confirmation?: ReservationConfirmation;
}

export async function createReservation(
  _prevState: ReservationActionState,
  formData: FormData
): Promise<ReservationActionState> {
  const ip = await clientIp();
  const limited = rateLimit(
    `reservation:${ip}`,
    RATE_LIMITS.reservation.limit,
    RATE_LIMITS.reservation.windowMs
  );
  if (!limited.ok) {
    return {
      status: "error",
      message: "Too many booking attempts. Please wait a few minutes and try again.",
    };
  }

  const parsed = reservationSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    guests: formData.get("guests"),
    date: formData.get("date"),
    time: formData.get("time"),
    seating: formData.get("seating"),
    occasion: formData.get("occasion") || undefined,
    specialRequests: formData.get("specialRequests") || undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const input = parsed.data;

  try {
    const reservationCode = await generateReservationCode();
    const reservation = await db.reservation.create({
      data: {
        reservationCode,
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        guests: input.guests,
        date: new Date(`${input.date}T00:00:00.000Z`),
        time: input.time,
        seating: input.seating,
        occasion: input.occasion,
        specialRequests: input.specialRequests,
      },
    });

    const emailData: ReservationEmailData = {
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
    };

    const customer = reservationCustomerEmail(emailData);
    const cafe = reservationCafeEmail(emailData);
    await Promise.allSettled([
      sendEmail({
        to: reservation.email,
        subject: customer.subject,
        html: customer.html,
        text: customer.text,
      }),
      sendEmail({
        to: cafeInbox(),
        subject: cafe.subject,
        html: cafe.html,
        text: cafe.text,
        replyTo: reservation.email,
      }),
    ]);

    return {
      status: "success",
      confirmation: {
        code: reservation.reservationCode,
        firstName: reservation.fullName.split(" ")[0] ?? reservation.fullName,
        fullName: reservation.fullName,
        guests: reservation.guests,
        dateLabel: formatDateLabel(input.date),
        timeLabel: formatTimeLabel(reservation.time),
        seating: reservation.seating,
      },
    };
  } catch {
    return {
      status: "error",
      message: "Something went wrong while saving your booking. Please try again or call us.",
    };
  }
}
