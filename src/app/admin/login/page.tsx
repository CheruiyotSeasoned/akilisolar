import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";
import { Alert } from "@/components/admin/ui";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; expired?: string }>;
}) {
  const { next, expired } = await searchParams;

  // Only ever somewhere inside the admin, never an address off the end of a
  // link someone sent.
  const destination = next?.startsWith("/admin") ? next : "/admin";

  return (
    <div className="flex min-h-screen items-center justify-center bg-forest-900 px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-7 text-center">
          <span className="display block text-2xl text-white">Chagika</span>
          <span className="mt-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-lime-accent">
            Content admin
          </span>
        </div>

        <div className="rounded-card bg-white p-7 shadow-2xl shadow-forest-900/30 sm:p-8">
          {expired ? (
            <div className="mb-5">
              <Alert tone="info">
                Your session has ended. Please sign in again.
              </Alert>
            </div>
          ) : null}

          <LoginForm next={destination} />
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          Staff only. Visitors want{" "}
          <a href="/" className="text-white/70 underline underline-offset-2">
            chagika.co.ke
          </a>
          .
        </p>
      </div>
    </div>
  );
}
