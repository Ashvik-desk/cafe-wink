"use client";

import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex cursor-pointer items-center justify-center gap-[11px] overflow-hidden rounded-full font-sans font-bold uppercase transition-[transform,box-shadow,background-color,color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-emerald text-white shadow-[0_16px_34px_-14px_rgba(11,107,83,0.85)] hover:-translate-y-[3px] hover:shadow-[0_24px_44px_-16px_rgba(11,107,83,0.95)]",
        gold: "bg-gold text-white shadow-[0_16px_34px_-14px_rgba(168,134,63,0.85)] hover:-translate-y-[3px] hover:shadow-[0_24px_44px_-16px_rgba(168,134,63,0.95)]",
        outline:
          "border-[1.5px] border-emerald bg-transparent text-emerald hover:-translate-y-0.5 hover:bg-emerald hover:text-white",
        glass:
          "border border-white/50 bg-white/12 text-white backdrop-blur-[10px] hover:-translate-y-[3px] hover:bg-white/22",
      },
      size: {
        sm: "px-6 py-3.5 text-[11px] tracking-[0.1em]",
        md: "px-[30px] py-[15px] text-xs tracking-[0.12em]",
        lg: "px-8 py-[17px] text-[12.5px] tracking-[0.13em]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  href?: string;
  children: ReactNode;
}

function spawnRipple(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const diameter = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");
  ripple.className = "cw-ripple";
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - rect.left - diameter / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - diameter / 2}px`;
  el.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 640);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, href, children, onClick, type, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size }), className);

    if (href) {
      return (
        <Link href={href} className={classes} onClick={spawnRipple}>
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={classes}
        onClick={(event) => {
          spawnRipple(event);
          onClick?.(event);
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
