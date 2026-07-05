import { db } from "@/lib/db";
import { getSession } from "@/lib/auth/session";
import { csvResponse, toCsv } from "@/lib/csv";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const subscribers = await db.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  const csv = toCsv(
    ["Email", "Subscribed at"],
    subscribers.map((subscriber) => [subscriber.email, subscriber.createdAt.toISOString()])
  );

  return csvResponse(`cafe-wink-subscribers-${Date.now()}.csv`, csv);
}
