import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full rounded-xl border-[1.5px] border-line bg-cream px-4 py-[15px] font-sans text-[15px] font-medium leading-none text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted/70 focus:border-emerald aria-invalid:border-nonveg aria-invalid:shadow-[0_0_0_2px_rgba(194,67,47,0.33)]";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(fieldClasses, className)} {...props} />
  )
);
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(fieldClasses, "resize-y leading-normal", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";
