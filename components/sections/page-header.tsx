import { SectionKicker } from "@/components/ui/section-kicker";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  watermark?: string;
  watermarkSide?: "left" | "right";
  radialPosition?: string;
  centered?: boolean;
  compact?: boolean;
  titleMaxWidth?: string;
}

export function PageHeader({
  kicker,
  title,
  description,
  watermark,
  watermarkSide = "right",
  radialPosition = "80% 0%",
  centered = false,
  compact = false,
  titleMaxWidth,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative overflow-hidden px-[clamp(22px,5vw,64px)] pt-[calc(74px+clamp(46px,8vw,90px))]",
        compact ? "pb-[clamp(36px,5vw,56px)]" : "pb-[clamp(40px,6vw,70px)]"
      )}
      style={{
        background: `radial-gradient(120% 130% at ${radialPosition}, #0d5744, #072b21)`,
      }}
    >
      {watermark ? (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-5 select-none font-script text-[clamp(90px,16vw,200px)] leading-[0.8] text-white/5",
            watermarkSide === "right" ? "right-[2%]" : "left-[2%]"
          )}
        >
          {watermark}
        </div>
      ) : null}
      <div
        className={cn("relative mx-auto max-w-[1220px]", centered && "max-w-[900px] text-center")}
      >
        <SectionKicker tone="light" lines={centered ? "both" : "left"}>
          {kicker}
        </SectionKicker>
        <h1
          className="mt-[18px] font-serif text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-none text-white"
          style={titleMaxWidth ? { maxWidth: titleMaxWidth } : undefined}
        >
          {title}
        </h1>
        {description ? (
          <p
            className={cn(
              "mt-4 max-w-[56ch] font-sans text-[16.5px] font-normal leading-[1.7] text-white/82",
              centered && "mx-auto max-w-[52ch]"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
