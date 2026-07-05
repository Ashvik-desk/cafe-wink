import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-6 py-16"
      style={{ background: "radial-gradient(120% 120% at 50% 20%, #0d5744 0%, #072b21 100%)" }}
    >
      <div className="w-full max-w-[420px]">
        <div className="text-center">
          <div className="font-script text-5xl leading-none text-white">
            Café <span className="text-gold-2">Wink</span>
          </div>
          <div className="mt-3 font-sans text-[10px] font-semibold uppercase leading-none tracking-[0.42em] text-white/60">
            Admin Console
          </div>
        </div>
        <div className="mt-8 rounded-3xl border border-line bg-cream p-8 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.6)]">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
