"use client";

import { useState, useTransition } from "react";
import type { ReservationStatus } from "@prisma/client";
import { updateReservationStatus } from "@/lib/actions/admin";
import { cn } from "@/lib/utils";

interface ReservationActionsProps {
  reservationId: string;
  status: ReservationStatus;
}

const TRANSITIONS: Record<
  ReservationStatus,
  { label: string; to: ReservationStatus; tone: string }[]
> = {
  PENDING: [
    { label: "Accept", to: "CONFIRMED", tone: "bg-emerald text-white hover:bg-emerald-2" },
    { label: "Reject", to: "REJECTED", tone: "bg-nonveg/10 text-nonveg hover:bg-nonveg/20" },
  ],
  CONFIRMED: [
    {
      label: "Complete",
      to: "COMPLETED",
      tone: "bg-viridian/12 text-viridian hover:bg-viridian/24",
    },
    { label: "Cancel", to: "CANCELLED", tone: "bg-muted/10 text-muted hover:bg-muted/20" },
  ],
  CANCELLED: [
    {
      label: "Re-confirm",
      to: "CONFIRMED",
      tone: "bg-emerald/10 text-emerald hover:bg-emerald/20",
    },
  ],
  REJECTED: [
    {
      label: "Re-confirm",
      to: "CONFIRMED",
      tone: "bg-emerald/10 text-emerald hover:bg-emerald/20",
    },
  ],
  COMPLETED: [],
};

export function ReservationActions({ reservationId, status }: ReservationActionsProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const actions = TRANSITIONS[status];

  if (actions.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((action) => (
        <button
          key={action.to}
          type="button"
          disabled={pending}
          onClick={() => {
            setError(null);
            startTransition(async () => {
              const result = await updateReservationStatus(reservationId, action.to);
              if (result.status === "error") {
                setError(result.message ?? "Update failed");
              }
            });
          }}
          className={cn(
            "cursor-pointer rounded-full px-3.5 py-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.08em] transition-colors disabled:pointer-events-none disabled:opacity-50",
            action.tone
          )}
        >
          {action.label}
        </button>
      ))}
      {error ? (
        <span role="alert" className="font-sans text-[11px] font-semibold text-nonveg">
          {error}
        </span>
      ) : null}
    </div>
  );
}
