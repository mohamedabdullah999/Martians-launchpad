import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main
      id="main"
      className="flex min-h-dvh items-center justify-center bg-hero p-6"
    >
      <div className="flex w-full max-w-[400px] flex-col gap-6 rounded-3xl border border-line bg-surface p-8 shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
        <Logo />
        <div>
          <h1 className="font-display text-2xl font-bold">Admin dashboard</h1>
          <p className="text-sm text-muted">
            Sign in to edit the site and see applications.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
