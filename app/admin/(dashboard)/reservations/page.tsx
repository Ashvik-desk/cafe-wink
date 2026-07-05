import type { Metadata } from "next";
import type { Prisma, ReservationStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { formatTimeLabel } from "@/lib/utils";
import { StatusBadge } from "@/components/admin/status-badge";
import { ReservationActions } from "@/components/admin/reservation-actions";
import { reservationStatusSchema } from "@/lib/validation";

export const metadata: Metadata = { title: "Reservations" };

export const dynamic = "force-dynamic";

interface ReservationsPageProps {
  searchParams: Promise<{ q?: string; status?: string }>;
}

export default async function AdminReservationsPage({ searchParams }: ReservationsPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const statusParsed = reservationStatusSchema.safeParse(params.status);
  const status: ReservationStatus | undefined = statusParsed.success
    ? statusParsed.data
    : undefined;

  const where: Prisma.ReservationWhereInput = {
    ...(status ? { status } : {}),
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
    take: 200,
  });

  const exportParams = new URLSearchParams();
  if (query) exportParams.set("q", query);
  if (status) exportParams.set("status", status);
  const exportHref = `/admin/reservations/export${exportParams.size ? `?${exportParams}` : ""}`;

  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-ink">Reservations</h1>
          <p className="mt-1 font-sans text-sm text-muted">
            {reservations.length} shown · search, filter and manage every booking.
          </p>
        </div>
        <a
          href={exportHref}
          className="rounded-full bg-gold px-5 py-3 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-white shadow-[0_10px_24px_-12px_rgba(168,134,63,0.8)] transition-transform hover:-translate-y-0.5"
        >
          Export CSV
        </a>
      </div>

      <form method="GET" className="mt-5 flex flex-wrap items-center gap-3">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search name, email, phone, ID…"
          className="w-[320px] max-w-full rounded-full border-[1.5px] border-line bg-white px-5 py-3 font-sans text-sm font-medium text-ink outline-none transition-colors focus:border-emerald"
        />
        <select
          name="status"
          defaultValue={status ?? ""}
          className="cursor-pointer rounded-full border-[1.5px] border-line bg-white px-4 py-3 font-sans text-sm font-medium text-ink outline-none transition-colors focus:border-emerald"
        >
          <option value="">All statuses</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="REJECTED">Rejected</option>
        </select>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-emerald px-5 py-3 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5"
        >
          Apply
        </button>
      </form>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)]">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-cream-2/60">
              {["Reservation", "Guest", "Date & time", "Party", "Status", "Actions"].map(
                (heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-4 py-3.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {reservations.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center font-sans text-sm text-muted">
                  No reservations match — try a different search or filter.
                </td>
              </tr>
            ) : (
              reservations.map((reservation) => (
                <tr key={reservation.id} className="align-top">
                  <td className="px-4 py-4">
                    <div className="font-mono text-[13px] font-bold text-gold-deep">
                      {reservation.reservationCode}
                    </div>
                    <div className="mt-1 font-sans text-[11px] text-muted">
                      booked{" "}
                      {reservation.createdAt.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-sans text-sm font-bold text-ink">
                      {reservation.fullName}
                    </div>
                    <div className="mt-0.5 font-sans text-xs text-muted">{reservation.phone}</div>
                    <div className="font-sans text-xs text-muted">{reservation.email}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-sans text-sm font-semibold text-ink">
                      {reservation.date.toLocaleDateString("en-GB", {
                        timeZone: "UTC",
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    <div className="mt-0.5 font-sans text-xs text-muted">
                      {formatTimeLabel(reservation.time)}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-sans text-sm font-semibold text-ink">
                      {reservation.guests} guests
                    </div>
                    <div className="mt-0.5 font-sans text-xs capitalize text-muted">
                      {reservation.seating.toLowerCase()}
                      {reservation.occasion ? ` · ${reservation.occasion}` : ""}
                    </div>
                    {reservation.specialRequests ? (
                      <div
                        className="mt-1 max-w-[220px] truncate font-sans text-xs italic text-ink-2"
                        title={reservation.specialRequests}
                      >
                        “{reservation.specialRequests}”
                      </div>
                    ) : null}
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={reservation.status} />
                  </td>
                  <td className="px-4 py-4">
                    <ReservationActions
                      reservationId={reservation.id}
                      status={reservation.status}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
