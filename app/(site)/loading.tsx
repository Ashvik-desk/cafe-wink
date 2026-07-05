export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-5">
        <span className="h-10 w-10 animate-cw-spin rounded-full border-[3px] border-line border-t-emerald" />
        <span className="font-sans text-[11px] font-semibold uppercase leading-none tracking-[0.3em] text-muted">
          Brewing…
        </span>
      </div>
    </div>
  );
}
