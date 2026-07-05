import "server-only";
import { randomInt } from "crypto";
import { db } from "@/lib/db";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE_LENGTH = 6;
const MAX_ATTEMPTS = 5;

function randomCode(): string {
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += ALPHABET[randomInt(ALPHABET.length)];
  }
  return `CW-${code}`;
}

export async function generateReservationCode(): Promise<string> {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const code = randomCode();
    const existing = await db.reservation.findUnique({
      where: { reservationCode: code },
      select: { id: true },
    });
    if (!existing) return code;
  }
  return `CW-${Date.now().toString(36).toUpperCase()}`;
}
