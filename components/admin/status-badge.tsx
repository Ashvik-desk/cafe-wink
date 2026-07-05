import type { ReservationStatus } from "@prisma/client";
import { cn } from "@/lib/utils";

const STYLES: Record<ReservationStatus, string> = {
  PENDING: "bg-amber/12 text-[#a06f22] border-amber/40",
  CONFIRMED: "bg-emerald/10 text-emerald border-emerald/30",
  CANCELLED: "bg-muted/10 text-muted border-muted/30",
  COMPLETED: "bg-viridian/12 text-viridian border-viridian/30",
  REJECTED: "bg-nonveg/10 text-nonveg border-nonveg/30",
};

export function StatusBadge({ status }: { status: ReservationStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-sans text-[10px] font-bold uppercase leading-none tracking-[0.08em]",
        STYLES[status]
      )}
    >
      {status.toLowerCase()}
    </span>
  );
}
