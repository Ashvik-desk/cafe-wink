"use client";

import { useActionState } from "react";
import { subscribeToNewsletter } from "@/lib/actions/newsletter";
import { initialActionState } from "@/types";
import { cn } from "@/lib/utils";

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialActionState);

  if (state.status === "success") {
    return (
      <div className="mt-7 inline-flex animate-cw-pop items-center gap-3 rounded-full border border-emerald/20 bg-emerald/10 px-[26px] py-4">
        <span className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-full bg-emerald text-sm text-white">
          ✓
        </span>
        <span className="font-sans text-[15px] font-semibold leading-[1.3] text-emerald">
          You&apos;re on the list. Welcome to Wink.
        </span>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="mx-auto mt-7 flex max-w-[480px] flex-wrap justify-center gap-3"
    >
      <input
        type="email"
        name="email"
        required
        placeholder="your@email.com"
        aria-label="Email address"
        aria-invalid={state.status === "error"}
        className={cn(
          "min-w-[200px] flex-1 rounded-full border-[1.5px] bg-white px-[22px] py-4 font-sans text-[15px] font-medium leading-none text-ink outline-none transition-colors duration-300 focus:border-emerald",
          state.status === "error" ? "border-nonveg" : "border-line"
        )}
      />
      <button
        type="submit"
        disabled={pending}
        className="whitespace-nowrap rounded-full bg-emerald px-[30px] py-4 font-sans text-xs font-bold uppercase leading-none tracking-[0.1em] text-white transition-transform duration-400 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
      >
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
      {state.status === "error" && state.message ? (
        <p role="alert" className="w-full font-sans text-[13px] font-semibold text-nonveg">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
