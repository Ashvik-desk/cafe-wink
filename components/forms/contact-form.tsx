"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { contactSchema } from "@/lib/validation";
import { sendContactMessage } from "@/lib/actions/contact";
import { initialActionState } from "@/types";
import { Input, Textarea } from "@/components/ui/input";
import { Label, LabelText } from "@/components/ui/label";

type ContactFormValues = z.input<typeof contactSchema>;

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value) formData.set(key, value);
      });
      const result = await sendContactMessage(initialActionState, formData);
      if (result.status === "success") {
        setDone(true);
      } else {
        setServerError(result.message ?? "Something went wrong. Please try again.");
      }
    });
  });

  if (done) {
    return (
      <div className="mt-[26px] animate-cw-pop rounded-[18px] border border-emerald/18 bg-emerald/6 px-6 py-[30px] text-center">
        <div className="mx-auto flex h-[60px] w-[60px] items-center justify-center rounded-full bg-emerald shadow-[0_16px_30px_-14px_rgba(11,107,83,0.7)]">
          <svg width="30" height="30" viewBox="0 0 44 44" fill="none" aria-hidden>
            <path
              d="M12 23l7 7 14-16"
              stroke="#fff"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-[18px] font-serif text-2xl font-semibold text-ink">Message sent!</h3>
        <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-ink-2">
          Thank you for writing to us. We&apos;ll be in touch very soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="mt-[26px] grid grid-cols-2 gap-[18px] max-[560px]:grid-cols-1">
        <Label>
          <LabelText>Name</LabelText>
          <Input
            type="text"
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
        </Label>
        <Label>
          <LabelText>Email</LabelText>
          <Input
            type="email"
            placeholder="your@email.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Label>
        <Label>
          <LabelText hint="optional">Phone</LabelText>
          <Input
            type="tel"
            placeholder="092893 00949"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
        </Label>
        <Label>
          <LabelText>Subject</LabelText>
          <Input
            type="text"
            placeholder="Private event, feedback…"
            aria-invalid={Boolean(errors.subject)}
            {...register("subject")}
          />
        </Label>
        <Label className="col-span-full">
          <LabelText>Message</LabelText>
          <Textarea
            rows={5}
            placeholder="Tell us what's on your mind…"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
        </Label>
      </div>

      {hasErrors || serverError ? (
        <div
          role="alert"
          className="mt-[18px] flex items-center gap-2.5 rounded-xl border border-nonveg/24 bg-nonveg/8 px-4 py-[13px]"
        >
          <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-nonveg text-xs text-white">
            !
          </span>
          <span className="font-sans text-[13.5px] font-semibold leading-[1.4] text-[#a5341f]">
            {serverError ??
              Object.values(errors)[0]?.message ??
              "Please fill in your name, a valid email, and a message."}
          </span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-[22px] w-full cursor-pointer rounded-full bg-emerald p-[18px] font-sans text-[13px] font-bold uppercase leading-none tracking-[0.12em] text-white shadow-[0_18px_38px_-16px_rgba(11,107,83,0.85)] transition-transform duration-400 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
