import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { todayInIst, formatTimeLabel } from "@/lib/utils";
import { StatusBadge } from "@/components/admin/status-badge";

export const metadata: Metadata = { title: "Dashboard" };

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const today = new Date(`${todayInIst()}T00:00:00.000Z`);

  const [
    totalReservations,
    pendingReservations,
    todayReservations,
    upcomingReservations,
    unreadMessages,
    totalMessages,
    subscribers,
    recentReservations,
  ] = await Promise.all([
    db.reservation.count(),
    db.reservation.count({ where: { status: "PENDING" } }),
    db.reservation.count({ where: { date: today, status: { notIn: ["CANCELLED", "REJECTED"] } } }),
    db.reservation.count({
      where: { date: { gte: today }, status: { notIn: ["CANCELLED", "REJECTED"] } },
    }),
    db.contactMessage.count({ where: { read: false } }),
    db.contactMessage.count(),
    db.newsletterSubscriber.count(),
    db.reservation.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const stats = [
    { label: "Total reservations", value: totalReservations, href: "/admin/reservations" },
    {
      label: "Pending approval",
      value: pendingReservations,
      href: "/admin/reservations?status=PENDING",
      accent: pendingReservations > 0,
    },
    { label: "Booked today", value: todayReservations, href: "/admin/reservations" },
    { label: "Upcoming bookings", value: upcomingReservations, href: "/admin/reservations" },
    {
      label: "Unread messages",
      value: unreadMessages,
      href: "/admin/messages",
      accent: unreadMessages > 0,
    },
    { label: "Messages total", value: totalMessages, href: "/admin/messages" },
    { label: "Newsletter subscribers", value: subscribers, href: "/admin/subscribers" },
  ];

  return (
    <main>
      <h1 className="font-serif text-3xl font-bold text-ink">Dashboard</h1>
      <p className="mt-1 font-sans text-sm text-muted">
        A quiet look at everything happening at Café Wink.
      </p>

      <div className="mt-6 grid grid-cols-4 gap-4 max-[1200px]:grid-cols-2 max-[600px]:grid-cols-1">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-2xl border border-line bg-white p-5 shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)] transition-transform hover:-translate-y-0.5"
          >
            <div className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              {stat.label}
            </div>
            <div
              className={`mt-2 font-serif text-4xl font-bold ${stat.accent ? "text-gold-deep" : "text-emerald"}`}
            >
              {stat.value}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-white shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-xl font-semibold text-ink">Latest reservations</h2>
          <Link
            href="/admin/reservations"
            className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-emerald"
          >
            View all →
          </Link>
        </div>
        {recentReservations.length === 0 ? (
          <p className="px-5 py-8 text-center font-sans text-sm text-muted">
            No reservations yet — they&apos;ll appear here the moment someone books.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {recentReservations.map((reservation) => (
              <li
                key={reservation.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div>
                  <div className="font-sans text-sm font-bold text-ink">
                    {reservation.fullName}
                    <span className="ml-2 font-mono text-xs font-semibold text-gold-deep">
                      {reservation.reservationCode}
                    </span>
                  </div>
                  <div className="mt-0.5 font-sans text-xs text-muted">
                    {reservation.date.toLocaleDateString("en-GB", {
                      timeZone: "UTC",
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    · {formatTimeLabel(reservation.time)} · {reservation.guests} guests ·{" "}
                    {reservation.seating.toLowerCase()}
                  </div>
                </div>
                <StatusBadge status={reservation.status} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
