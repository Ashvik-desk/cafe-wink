import { headers } from "next/headers";

interface Bucket {
  timestamps: number[];
}

const store = new Map<string, Bucket>();

const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;
let lastCleanup = Date.now();

function cleanup(windowMs: number) {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, bucket] of store) {
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
    if (bucket.timestamps.length === 0) store.delete(key);
  }
}

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  cleanup(windowMs);
  const now = Date.now();
  const bucket = store.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
  if (bucket.timestamps.length >= limit) {
    store.set(key, bucket);
    return { ok: false, remaining: 0 };
  }
  bucket.timestamps.push(now);
  store.set(key, bucket);
  return { ok: true, remaining: limit - bucket.timestamps.length };
}

export async function clientIp(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0];
    if (first) return first.trim();
  }
  return headerList.get("x-real-ip") ?? "unknown";
}

export const RATE_LIMITS = {
  reservation: { limit: 5, windowMs: 10 * 60 * 1000 },
  contact: { limit: 5, windowMs: 10 * 60 * 1000 },
  newsletter: { limit: 6, windowMs: 10 * 60 * 1000 },
  login: { limit: 5, windowMs: 15 * 60 * 1000 },
} as const;
