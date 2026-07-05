"use client";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <div className="font-script text-[clamp(34px,5vw,52px)] leading-none text-gold-deep">
        a spilled cup,
      </div>
      <h1 className="mt-3 font-serif text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.05] text-ink">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-[44ch] font-sans text-[15.5px] leading-[1.7] text-ink-2">
        We&apos;re mopping it up already. Try again in a moment — or call us and we&apos;ll sort it
        out the old-fashioned way.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 cursor-pointer rounded-full bg-emerald px-8 py-4 font-sans text-xs font-bold uppercase leading-none tracking-[0.12em] text-white shadow-[0_16px_34px_-14px_rgba(11,107,83,0.85)] transition-transform duration-400 hover:-translate-y-0.5"
      >
        Try Again
      </button>
    </main>
  );
}
