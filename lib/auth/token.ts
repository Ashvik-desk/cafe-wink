import { jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "cw_session";

export function sessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be set to a random string of at least 32 characters");
    }
    return new TextEncoder().encode("cafe-wink-development-secret-key-0000000");
  }
  return new TextEncoder().encode(secret);
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, sessionSecret());
    return Boolean(payload.sub);
  } catch {
    return false;
  }
}
