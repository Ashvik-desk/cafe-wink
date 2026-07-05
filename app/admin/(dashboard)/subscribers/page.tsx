import type { Metadata } from "next";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Newsletter" };

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const subscribers = await db.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-ink">Newsletter</h1>
          <p className="mt-1 font-sans text-sm text-muted">
            {subscribers.length} subscriber{subscribers.length === 1 ? "" : "s"} on the list.
          </p>
        </div>
        <a
          href="/admin/subscribers/export"
          className="rounded-full bg-gold px-5 py-3 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-white shadow-[0_10px_24px_-12px_rgba(168,134,63,0.8)] transition-transform hover:-translate-y-0.5"
        >
          Export CSV
        </a>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)]">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-cream-2/60">
              <th
                scope="col"
                className="px-4 py-3.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted"
              >
                Email
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted"
              >
                Subscribed
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {subscribers.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-4 py-10 text-center font-sans text-sm text-muted">
                  No subscribers yet — the list grows from the newsletter card on the homepage.
                </td>
              </tr>
            ) : (
              subscribers.map((subscriber) => (
                <tr key={subscriber.id}>
                  <td className="px-4 py-3.5 font-sans text-sm font-semibold text-ink">
                    {subscriber.email}
                  </td>
                  <td className="px-4 py-3.5 font-sans text-xs text-muted">
                    {subscriber.createdAt.toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}{" "}
                    IST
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
