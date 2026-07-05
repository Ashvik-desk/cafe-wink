import type { NextRequest } from "next/server";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth/session";
import { csvResponse, toCsv } from "@/lib/csv";
import { reservationStatusSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  const statusParsed = reservationStatusSchema.safeParse(
    request.nextUrl.searchParams.get("status")
  );

  const where: Prisma.ReservationWhereInput = {
    ...(statusParsed.success ? { status: statusParsed.data } : {}),
    ...(query
      ? {
          OR: [
            { fullName: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
            { phone: { contains: query } },
            { reservationCode: { contains: query, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const reservations = await db.reservation.findMany({
    where,
    orderBy: [{ date: "desc" }, { time: "desc" }],
  });

  const csv = toCsv(
    [
      "Reservation ID",
      "Name",
      "Email",
      "Phone",
      "Guests",
      "Date",
      "Time",
      "Seating",
      "Occasion",
      "Special requests",
      "Status",
      "Booked at",
    ],
    reservations.map((reservation) => [
      reservation.reservationCode,
      reservation.fullName,
      reservation.email,
      reservation.phone,
      reservation.guests,
      reservation.date.toISOString().slice(0, 10),
      reservation.time,
      reservation.seating,
      reservation.occasion ?? "",
      reservation.specialRequests ?? "",
      reservation.status,
      reservation.createdAt.toISOString(),
    ])
  );

  return csvResponse(`cafe-wink-reservations-${Date.now()}.csv`, csv);
}
