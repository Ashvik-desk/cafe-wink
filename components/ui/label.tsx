import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Label({ className, children, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={cn("flex flex-col gap-2", className)} {...props}>
      {children}
    </label>
  );
}

export function LabelText({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <span className="font-sans text-xs font-semibold uppercase leading-none tracking-[0.06em] text-ink-2">
      {children}
      {hint ? (
        <span className="ml-1 font-medium normal-case tracking-normal text-muted">({hint})</span>
      ) : null}
    </span>
  );
}
