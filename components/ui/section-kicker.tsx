import { cn } from "@/lib/utils";

interface SectionKickerProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  lines?: "left" | "both";
  className?: string;
}

export function SectionKicker({
  children,
  tone = "dark",
  lines = "left",
  className,
}: SectionKickerProps) {
  const color = tone === "dark" ? "text-gold-deep" : "text-gold-2";
  const lineColor = tone === "dark" ? "bg-gold-deep" : "bg-gold-2";
  const lineWidth = lines === "both" ? "w-[22px]" : "w-[26px]";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.28em]",
        color,
        className
      )}
    >
      <span aria-hidden className={cn("h-px", lineWidth, lineColor)} />
      {children}
      {lines === "both" ? <span aria-hidden className={cn("h-px", lineWidth, lineColor)} /> : null}
    </div>
  );
}
