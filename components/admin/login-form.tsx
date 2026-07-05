"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { login } from "@/lib/actions/auth";
import { initialActionState } from "@/types";
import { Input } from "@/components/ui/input";
import { Label, LabelText } from "@/components/ui/label";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialActionState);
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "";

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="from" value={from} />
      <Label>
        <LabelText>Email</LabelText>
        <Input
          type="email"
          name="email"
          required
          autoComplete="username"
          placeholder="admin@cafewink.in"
        />
      </Label>
      <Label>
        <LabelText>Password</LabelText>
        <Input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          placeholder="••••••••••••"
        />
      </Label>
      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-nonveg/24 bg-nonveg/8 px-4 py-3 font-sans text-[13.5px] font-semibold text-[#a5341f]"
        >
          {state.message}
        </div>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-1 w-full cursor-pointer rounded-full bg-emerald p-4 font-sans text-[13px] font-bold uppercase leading-none tracking-[0.12em] text-white shadow-[0_18px_38px_-16px_rgba(11,107,83,0.85)] transition-transform duration-400 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}
