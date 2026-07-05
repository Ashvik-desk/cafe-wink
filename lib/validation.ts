import { z } from "zod";
import { MAX_GUESTS, MIN_GUESTS, OCCASIONS, RESERVATION_TIMES } from "@/constants/site";
import { nowTimeInIst, todayInIst } from "@/lib/utils";

const PHONE_REGEX = /^\+?[0-9\s()-]{7,17}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const trimmed = (max: number, label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be at most ${max} characters`);

export const reservationSchema = z
  .object({
    fullName: trimmed(100, "Full name").min(2, "Please enter your full name"),
    email: z.email("Please enter a valid email address").max(254),
    phone: z.string().trim().regex(PHONE_REGEX, "Please enter a valid phone number"),
    guests: z.coerce
      .number()
      .int("Guests must be a whole number")
      .min(MIN_GUESTS, `We seat at least ${MIN_GUESTS} guest`)
      .max(MAX_GUESTS, `For parties above ${MAX_GUESTS}, please call us`),
    date: z.string().regex(ISO_DATE_REGEX, "Please pick a reservation date"),
    time: z.enum(RESERVATION_TIMES, { error: "Please pick a reservation time" }),
    seating: z.enum(["INDOOR", "OUTDOOR"], { error: "Please choose a seating preference" }),
    occasion: z.enum(OCCASIONS).optional(),
    specialRequests: z
      .string()
      .trim()
      .max(1000, "Special requests must be at most 1000 characters")
      .optional()
      .transform((value) => (value ? value : undefined)),
  })
  .superRefine((data, ctx) => {
    const parsed = new Date(`${data.date}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) {
      ctx.addIssue({ code: "custom", path: ["date"], message: "That date is not valid" });
      return;
    }
    const today = todayInIst();
    if (data.date < today) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: "Reservations cannot be made for a past date",
      });
      return;
    }
    if (data.date === today && data.time <= nowTimeInIst()) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: "That time has already passed today — pick a later slot",
      });
    }
  });

export type ReservationInput = z.infer<typeof reservationSchema>;

export const contactSchema = z.object({
  name: trimmed(100, "Name").min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address").max(254),
  phone: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined))
    .refine((value) => value === undefined || PHONE_REGEX.test(value), {
      message: "Please enter a valid phone number",
    }),
  subject: trimmed(150, "Subject"),
  message: trimmed(3000, "Message").min(10, "Tell us a little more — at least 10 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.email("Please enter a valid email address").max(254),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const reservationStatusSchema = z.enum([
  "PENDING",
  "CONFIRMED",
  "CANCELLED",
  "COMPLETED",
  "REJECTED",
]);
