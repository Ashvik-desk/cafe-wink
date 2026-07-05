import Link from "next/link";

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ background: "radial-gradient(120% 120% at 50% 20%, #0d5744 0%, #072b21 100%)" }}
    >
      <div className="font-script text-[clamp(40px,6vw,64px)] leading-none text-gold-2">oh no,</div>
      <h1 className="mt-3 font-serif text-[clamp(4rem,14vw,9rem)] font-bold leading-none text-white">
        404
      </h1>
      <p className="mt-4 max-w-[44ch] font-sans text-base leading-[1.7] text-white/78">
        This table doesn&apos;t exist — but plenty of lovely ones do. Let us walk you back to the
        good part.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3.5">
        <Link
          href="/"
          className="rounded-full bg-gold px-8 py-4 font-sans text-xs font-bold uppercase leading-none tracking-[0.12em] text-white shadow-[0_16px_34px_-14px_rgba(168,134,63,0.85)] transition-transform duration-400 hover:-translate-y-0.5"
        >
          Back Home
        </Link>
        <Link
          href="/menu"
          className="rounded-full border border-white/40 px-8 py-4 font-sans text-xs font-bold uppercase leading-none tracking-[0.12em] text-white transition-colors duration-400 hover:bg-white/14"
        >
          See the Menu
        </Link>
      </div>
    </main>
  );
}
