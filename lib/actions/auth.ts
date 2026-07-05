"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { loginSchema } from "@/lib/validation";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { clientIp, rateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import type { ActionState } from "@/types";

const SAFE_REDIRECT = /^\/admin(\/[a-zA-Z0-9\-/]*)?$/;

export async function login(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const ip = await clientIp();
  const limited = rateLimit(`login:${ip}`, RATE_LIMITS.login.limit, RATE_LIMITS.login.windowMs);
  if (!limited.ok) {
    return { status: "error", message: "Too many login attempts. Try again in 15 minutes." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Enter a valid email and password." };
  }

  const user = await db.adminUser.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return { status: "error", message: "Incorrect email or password." };
  }

  await db.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createSession({ sub: user.id, email: user.email, name: user.name, role: user.role });

  const from = formData.get("from");
  const target = typeof from === "string" && SAFE_REDIRECT.test(from) ? from : "/admin";
  redirect(target);
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
