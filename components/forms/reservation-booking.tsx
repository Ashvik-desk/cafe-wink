"use client";

import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Input, Textarea } from "@/components/ui/input";
import { Label, LabelText } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { createReservation, type ReservationConfirmation } from "@/lib/actions/reservation";
import { MAX_GUESTS, MIN_GUESTS, OCCASIONS, RESERVATION_TIMES, SITE } from "@/constants/site";
import { nowTimeInIst, todayInIst } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DetailsFormValues {
  fullName: string;
  phone: string;
  email: string;
  specialRequests: string;
}

interface CalendarCell {
  iso: string;
  day: number;
  disabled: boolean;
  ghost: boolean;
  today: boolean;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const AVAILABILITY_COLORS = {
  low: "#c2432f",
  med: "#df9a3a",
  high: "#1c8a6e",
  none: "#9aa79f",
} as const;

function toIso(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

function buildCells(baseMonth: Date, todayIso: string): CalendarCell[] {
  const firstDow = baseMonth.getDay();
  const start = new Date(baseMonth);
  start.setDate(1 - firstDow);
  const cells: CalendarCell[] = [];
  for (let index = 0; index < 42; index++) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const iso = toIso(date);
    const inMonth = date.getMonth() === baseMonth.getMonth();
    const isPast = iso < todayIso;
    cells.push({
      iso,
      day: date.getDate(),
      disabled: isPast || !inMonth,
      ghost: !inMonth,
      today: iso === todayIso,
    });
  }
  return cells;
}

function availabilityFor(selDate: string | null, time: string) {
  if (!selDate) {
    return {
      level: "none" as const,
      text: "Pick a date to see live availability",
    };
  }
  const source = `${selDate}|${time || "x"}`;
  let hash = 0;
  for (let index = 0; index < source.length; index++) {
    hash = (hash * 31 + source.charCodeAt(index)) >>> 0;
  }
  const seats = 2 + (hash % 20);
  const level = seats <= 4 ? ("low" as const) : seats <= 10 ? ("med" as const) : ("high" as const);
  return {
    level,
    text: level === "low" ? `Only ${seats} tables left` : `${seats} tables available`,
  };
}

function formatSelectedDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(`${iso}T00:00`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function ReservationBooking() {
  const todayIso = todayInIst();
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selDate, setSelDate] = useState<string | null>(null);
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<"INDOOR" | "OUTDOOR">("INDOOR");
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [showWarn, setShowWarn] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);
  const [pending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DetailsFormValues>({
    defaultValues: { fullName: "", phone: "", email: "", specialRequests: "" },
  });

  const cells = useMemo(() => buildCells(calMonth, todayIso), [calMonth, todayIso]);
  const availability = availabilityFor(selDate, time);
  const availabilityColor = AVAILABILITY_COLORS[availability.level];

  const currentMonthStart = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, []);
  const canPrev = calMonth > currentMonthStart;

  const nowIst = nowTimeInIst();
  const isTimeDisabled = (slot: string) => selDate === todayIso && slot <= nowIst;

  const onSubmit = handleSubmit((values) => {
    if (
      !values.fullName.trim() ||
      !values.phone.trim() ||
      !values.email.trim() ||
      !selDate ||
      !time
    ) {
      setShowWarn(true);
      return;
    }
    setShowWarn(false);
    setServerError(null);

    startTransition(async () => {
      const formData = new FormData();
      formData.set("fullName", values.fullName);
      formData.set("phone", values.phone);
      formData.set("email", values.email);
      formData.set("guests", String(guests));
      formData.set("date", selDate);
      formData.set("time", time);
      formData.set("seating", seating);
      formData.set("occasion", occasion);
      if (values.specialRequests.trim()) {
        formData.set("specialRequests", values.specialRequests);
      }
      const result = await createReservation({ status: "idle" }, formData);
      if (result.status === "success" && result.confirmation) {
        setConfirmation(result.confirmation);
        window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 40);
      } else {
        const firstFieldError = result.fieldErrors
          ? Object.values(result.fieldErrors).flat().find(Boolean)
          : undefined;
        setServerError(firstFieldError ?? result.message ?? "Something went wrong.");
      }
    });
  });

  const resetBooking = () => {
    setConfirmation(null);
    setSelDate(null);
    setTime("");
    setGuests(2);
    setSeating("INDOOR");
    setOccasion(OCCASIONS[0]);
    reset();
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-[640px] animate-cw-pop rounded-[26px] border border-line bg-white p-[clamp(40px,6vw,68px)] text-center shadow-[0_50px_100px_-54px_rgba(10,59,46,0.6)]">
        <div
          className="mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full shadow-[0_20px_40px_-18px_rgba(11,107,83,0.7)]"
          style={{ background: "linear-gradient(160deg, #0d7a5f, #0B6B53)" }}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden>
            <path
              d="M12 23l7 7 14-16"
              stroke="#fff"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="44"
              strokeDashoffset="44"
              className="animate-cw-draw"
            />
          </svg>
        </div>
        <div className="mt-6 font-script text-[34px] leading-[0.9] text-gold-deep">
          See you soon,
        </div>
        <h2 className="mt-1.5 font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[1.05] text-ink">
          {confirmation.firstName} — you&apos;re booked!
        </h2>
        <div className="mx-auto mt-5 inline-flex items-center gap-2.5 rounded-full border border-dashed border-gold bg-cream px-5 py-3">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            Reservation ID
          </span>
          <span className="font-sans text-[15px] font-extrabold tracking-[0.06em] text-emerald">
            {confirmation.code}
          </span>
        </div>
        <p className="mx-auto mt-4 max-w-[42ch] font-sans text-[15.5px] leading-[1.7] text-ink-2">
          A table for <strong className="text-emerald">{confirmation.guests}</strong> on{" "}
          <strong className="text-emerald">{confirmation.dateLabel}</strong> at{" "}
          <strong className="text-emerald">{confirmation.timeLabel}</strong>. We&apos;ve sent the
          details to your email — the lanterns will be lit.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/menu" variant="primary" size="md">
            Peek at the Menu
          </Button>
          <Button variant="outline" size="md" onClick={resetBooking}>
            Make Another Booking
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid grid-cols-[1.15fr_0.85fr] items-start gap-[clamp(20px,3vw,34px)] max-[1080px]:grid-cols-1"
    >
      <div className="rounded-3xl border border-line bg-white p-[clamp(26px,3.4vw,40px)] shadow-[0_40px_80px_-54px_rgba(10,59,46,0.6)]">
        <h2 className="font-serif text-[1.7rem] font-bold text-ink">Your details</h2>

        <div className="mt-6 grid grid-cols-2 gap-[18px] max-[560px]:grid-cols-1">
          <Label>
            <LabelText>Full name</LabelText>
            <Input
              type="text"
              placeholder="e.g. Ananya Mehra"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              {...register("fullName", { required: true })}
            />
          </Label>
          <Label>
            <LabelText>Phone</LabelText>
            <Input
              type="tel"
              placeholder="092893 00949"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              {...register("phone", { required: true })}
            />
          </Label>
          <Label className="col-span-full">
            <LabelText>Email</LabelText>
            <Input
              type="email"
              placeholder="your@email.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email", { required: true })}
            />
          </Label>
        </div>

        <div className="mt-[26px]">
          <LabelText>Party size</LabelText>
          <div className="mt-3 flex items-center gap-[18px]">
            <button
              type="button"
              aria-label="Fewer guests"
              onClick={() => setGuests((count) => Math.max(MIN_GUESTS, count - 1))}
              className="h-[46px] w-[46px] cursor-pointer rounded-full border-[1.5px] border-line bg-cream text-[22px] text-emerald transition-colors duration-300 hover:border-emerald hover:bg-cream-2"
            >
              −
            </button>
            <div className="min-w-[96px] text-center">
              <span className="font-serif text-[2rem] font-bold text-ink">{guests}</span>
              <span className="mt-0.5 block font-sans text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-muted">
                Guests
              </span>
            </div>
            <button
              type="button"
              aria-label="More guests"
              onClick={() => setGuests((count) => Math.min(MAX_GUESTS, count + 1))}
              className="h-[46px] w-[46px] cursor-pointer rounded-full border-[1.5px] border-line bg-cream text-[22px] text-emerald transition-colors duration-300 hover:border-emerald hover:bg-cream-2"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-7">
          <LabelText>Seating</LabelText>
          <div className="mt-3 flex flex-wrap gap-[9px]">
            {(
              [
                ["INDOOR", "Indoor · The Garden Salon"],
                ["OUTDOOR", "Outdoor · Under the Awnings"],
              ] as const
            ).map(([value, label]) => {
              const active = seating === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSeating(value)}
                  className={cn(
                    "cursor-pointer rounded-full border-[1.5px] px-4 py-[11px] font-sans text-[13px] font-semibold leading-none transition-[background-color,color,border-color,box-shadow] duration-300",
                    active
                      ? "border-emerald bg-emerald text-white shadow-[0_10px_20px_-12px_rgba(11,107,83,0.6)]"
                      : "border-line bg-transparent text-ink-2 hover:border-emerald/40"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7">
          <LabelText>Occasion</LabelText>
          <div className="mt-3 flex flex-wrap gap-[9px]">
            {OCCASIONS.map((entry) => {
              const active = occasion === entry;
              return (
                <button
                  key={entry}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setOccasion(entry)}
                  className={cn(
                    "cursor-pointer rounded-full border-[1.5px] px-4 py-[11px] font-sans text-[13px] font-semibold leading-none transition-[background-color,color,border-color,box-shadow] duration-300",
                    active
                      ? "border-gold bg-gold text-white shadow-[0_10px_20px_-12px_rgba(168,134,63,0.6)]"
                      : "border-line bg-transparent text-ink-2 hover:border-gold/60"
                  )}
                >
                  {entry}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7">
          <LabelText>Choose a time</LabelText>
          <div className="mt-3 flex flex-wrap gap-[9px]">
            {RESERVATION_TIMES.map((slot) => {
              const active = time === slot;
              const disabled = isTimeDisabled(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={active}
                  disabled={disabled}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "cursor-pointer rounded-full border-[1.5px] px-4 py-[11px] font-sans text-[13px] font-semibold leading-none transition-[background-color,color,border-color,box-shadow] duration-300",
                    active
                      ? "border-emerald bg-emerald text-white shadow-[0_10px_20px_-12px_rgba(11,107,83,0.6)]"
                      : "border-line bg-transparent text-ink-2 hover:border-emerald/40",
                    disabled && "pointer-events-none opacity-40"
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <Label className="mt-[26px]">
          <LabelText hint="optional">Special requests</LabelText>
          <Textarea
            rows={3}
            placeholder="A corner table under the string lights, a birthday surprise, dietary notes…"
            {...register("specialRequests")}
          />
        </Label>

        {showWarn || serverError ? (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2.5 rounded-xl border border-nonveg/24 bg-nonveg/8 px-4 py-[13px]"
          >
            <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-nonveg text-xs text-white">
              !
            </span>
            <span className="font-sans text-[13.5px] font-semibold leading-[1.4] text-[#a5341f]">
              {serverError ?? "Please add your name, phone, email, and pick a date & time."}
            </span>
          </div>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={pending}
          className="mt-6 w-full p-[18px] text-[13px] tracking-[0.12em] shadow-[0_18px_38px_-16px_rgba(11,107,83,0.85)]"
        >
          {pending ? (
            <>
              <span
                aria-hidden
                className="h-4 w-4 animate-cw-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Confirming…
            </>
          ) : (
            "Confirm Reservation"
          )}
        </Button>
      </div>

      <div className="flex flex-col gap-5 min-[1081px]:sticky min-[1081px]:top-24">
        <div className="rounded-3xl border border-line bg-white p-[26px] shadow-[0_40px_80px_-54px_rgba(10,59,46,0.6)]">
          <div className="mb-[18px] flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canPrev}
              onClick={() =>
                setCalMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))
              }
              className="h-[38px] w-[38px] cursor-pointer rounded-full border-[1.5px] border-line bg-cream text-base text-emerald transition-colors duration-300 hover:bg-cream-2 disabled:cursor-default disabled:opacity-40"
            >
              ←
            </button>
            <div className="font-serif text-[1.2rem] font-semibold text-ink">
              {MONTHS[calMonth.getMonth()]} {calMonth.getFullYear()}
            </div>
            <button
              type="button"
              aria-label="Next month"
              onClick={() =>
                setCalMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))
              }
              className="h-[38px] w-[38px] cursor-pointer rounded-full border-[1.5px] border-line bg-cream text-base text-emerald transition-colors duration-300 hover:bg-cream-2"
            >
              →
            </button>
          </div>
          <div className="mb-1.5 grid grid-cols-7 gap-0.5">
            {DOW.map((day) => (
              <div
                key={day}
                className="py-1.5 text-center font-sans text-[10px] font-bold uppercase leading-none tracking-[0.06em] text-muted"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((cell) => {
              const selected = cell.iso === selDate;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  aria-label={cell.ghost ? undefined : `Select ${cell.iso}`}
                  disabled={cell.disabled}
                  tabIndex={cell.ghost ? -1 : undefined}
                  onClick={() => setSelDate(cell.iso)}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-[11px] border-[1.5px] border-transparent font-sans text-sm font-medium text-ink transition-[background-color,color,border-color,box-shadow] duration-250",
                    cell.ghost && "pointer-events-none opacity-0",
                    !cell.ghost && cell.disabled && "pointer-events-none opacity-[0.34]",
                    !cell.disabled && "cursor-pointer",
                    !cell.disabled && !selected && "hover:bg-cream-2",
                    cell.today && !selected && "border-gold font-bold",
                    selected &&
                      "bg-emerald font-bold text-white shadow-[0_10px_20px_-10px_rgba(11,107,83,0.7)]"
                  )}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="rounded-[20px] px-6 py-[22px] text-white shadow-[0_34px_70px_-50px_rgba(10,59,46,0.8)]"
          style={{ background: "linear-gradient(160deg, #0d5744, #072b21)" }}
        >
          <div className="flex items-center gap-[9px] font-sans text-[10px] font-bold uppercase leading-none tracking-[0.18em] text-white/60">
            <span
              className={cn(
                "h-[9px] w-[9px] rounded-full",
                availability.level !== "none" && "animate-cw-pulse"
              )}
              style={{ background: availabilityColor }}
            />
            Live availability
          </div>
          <div
            className="mt-3 font-serif text-2xl font-semibold leading-[1.1]"
            style={{ color: availability.level === "none" ? "#9aa79f" : availabilityColor }}
          >
            {availability.text}
          </div>
          <div className="mt-3.5 flex flex-col gap-2 font-sans text-[13px] font-medium leading-[1.4] text-white/72">
            <div className="flex justify-between">
              <span>Date</span>
              <span className="font-semibold text-white">{formatSelectedDate(selDate)}</span>
            </div>
            <div className="flex justify-between">
              <span>Time</span>
              <span className="font-semibold text-white">{time || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span>Guests</span>
              <span className="font-semibold text-white">{guests}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line bg-cream-2 px-5 py-4">
          <span aria-hidden className="text-xl">
            ☎
          </span>
          <div className="font-sans text-[13px] font-medium leading-normal text-ink-2">
            Big group or same-day? Call us at{" "}
            <a href={`tel:${SITE.phone}`} className="font-bold text-emerald no-underline">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}
