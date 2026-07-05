import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { MessageActions } from "@/components/admin/message-actions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Messages" };

export const dynamic = "force-dynamic";

interface MessagesPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function AdminMessagesPage({ searchParams }: MessagesPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";

  const where: Prisma.ContactMessageWhereInput = query
    ? {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { email: { contains: query, mode: "insensitive" } },
          { subject: { contains: query, mode: "insensitive" } },
          { message: { contains: query, mode: "insensitive" } },
        ],
      }
    : {};

  const messages = await db.contactMessage.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <main>
      <h1 className="font-serif text-3xl font-bold text-ink">Messages</h1>
      <p className="mt-1 font-sans text-sm text-muted">
        {messages.length} shown · notes from the contact form.
      </p>

      <form method="GET" className="mt-5 flex flex-wrap items-center gap-3">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search name, email, subject, text…"
          className="w-[320px] max-w-full rounded-full border-[1.5px] border-line bg-white px-5 py-3 font-sans text-sm font-medium text-ink outline-none transition-colors focus:border-emerald"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-emerald px-5 py-3 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-white transition-transform hover:-translate-y-0.5"
        >
          Search
        </button>
      </form>

      <div className="mt-6 flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white px-5 py-10 text-center font-sans text-sm text-muted">
            No messages found.
          </div>
        ) : (
          messages.map((message) => (
            <article
              key={message.id}
              className={cn(
                "rounded-2xl border bg-white p-5 shadow-[0_20px_44px_-40px_rgba(10,59,46,0.6)]",
                message.read ? "border-line" : "border-gold/50"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {!message.read ? (
                      <span className="rounded-full bg-gold/15 px-2.5 py-1 font-sans text-[10px] font-bold uppercase leading-none tracking-[0.08em] text-gold-deep">
                        New
                      </span>
                    ) : null}
                    <h2 className="font-sans text-[15px] font-bold text-ink">{message.subject}</h2>
                  </div>
                  <div className="mt-1 font-sans text-xs text-muted">
                    {message.name} · {message.email}
                    {message.phone ? ` · ${message.phone}` : ""}
                  </div>
                  <div className="mt-0.5 font-sans text-[11px] text-muted">
                    {message.createdAt.toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}{" "}
                    IST
                  </div>
                </div>
                <MessageActions messageId={message.id} read={message.read} />
              </div>
              <p className="mt-3 whitespace-pre-wrap border-t border-line pt-3 font-sans text-sm leading-relaxed text-ink-2">
                {message.message}
              </p>
            </article>
          ))
        )}
      </div>
    </main>
  );
}
