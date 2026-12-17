import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowButton } from "@/components/ui";

/*
 * The root 404, used for any URL that matches no route at all. It sits above
 * the (site) group, so it brings its own header and footer rather than
 * inheriting them.
 */
export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="flex min-h-screen items-center bg-forest-900 px-5 pt-24">
          <div className="shell">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-accent">
              404
            </p>
            <h1 className="display mt-5 text-5xl text-white sm:text-7xl">
              This page is <span className="text-lime-accent">off-grid.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">
              The page you are looking for has moved or never existed. Head back
              and we will point you at the right system.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ArrowButton href="/" variant="dark">
                Back to home
              </ArrowButton>
              <ArrowButton href="/contact" variant="light">
                Get in Touch
              </ArrowButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
