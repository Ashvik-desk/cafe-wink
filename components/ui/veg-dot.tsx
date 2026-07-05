import type { VegType } from "@/types";
import { VEG_DOT_COLORS } from "@/constants/menu";
import { cn } from "@/lib/utils";

const VEG_LABELS: Record<VegType, string> = {
  veg: "Vegetarian",
  egg: "Contains egg",
  nonveg: "Non-vegetarian",
};

interface VegDotProps {
  type: VegType;
  size?: number;
  className?: string;
}

export function VegDot({ type, size = 16, className }: VegDotProps) {
  const color = VEG_DOT_COLORS[type];
  return (
    <span
      role="img"
      aria-label={VEG_LABELS[type]}
      className={cn("inline-flex flex-none items-center justify-center rounded-[4px]", className)}
      style={{ width: size, height: size, border: `1.5px solid ${color}` }}
    >
      <span
        className="rounded-full"
        style={{ width: size * 0.44, height: size * 0.44, background: color }}
      />
    </span>
  );
}
