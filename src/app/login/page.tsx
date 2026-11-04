import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import { Wordmark } from "@/components/Header";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portal Login",
  description: `Sign in to the ${company.name} client portal.`,
  robots: { index: false, follow: true },
};

const fieldClass =
  "w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors placeholder:text-forest-800/35 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

export default function LoginPage() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-forest-900 px-4 pb-16 pt-28">
      <Photo
        src="/images/hero-solar-farm.jpg"
        alt="Solar farm in Kenya"
        className="absolute inset-0 -z-10 opacity-25"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-forest-900/70 to-forest-900" />

      <div className="mx-auto w-full max-w-md">
        <div className="rounded-card bg-white p-9 shadow-2xl shadow-forest-900/30 sm:p-11">
          <div className="[&_a]:pointer-events-none">
            <Wordmark surface="light" />
          </div>

          <h1 className="display mt-8 text-3xl text-ink">Portal Login</h1>
          <p className="mt-2 text-sm text-forest-800/60">
            Monitor your system performance and service history.
          </p>

          <form className="mt-9 space-y-5">
            <div>
              <label
                htmlFor="portal-email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Email Address
              </label>
              <input
                id="portal-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>
            <div>
              <label
                htmlFor="portal-password"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Password
              </label>
              <input
                id="portal-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className={fieldClass}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand-500 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              Sign in
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-forest-800/60">
            Not a client yet?{" "}
            <Link
              href="/contact"
              className="font-semibold text-brand-600 underline underline-offset-2"
            >
              Request a survey
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          {company.copyright}
        </p>
      </div>
    </section>
  );
}
