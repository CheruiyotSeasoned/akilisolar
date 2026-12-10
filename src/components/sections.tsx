import Photo from "./Photo";
import { ArrowButton, Eyebrow } from "./ui";
import { company } from "@/lib/content";

/** Dark full-bleed hero used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  image,
  cta,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  image: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-forest-900 pb-14 pt-40 sm:min-h-[68vh] sm:pb-20">
      {/* Faded solar-farm backdrop, consistent across every page */}
      <Photo
        src={image}
        alt={`${eyebrow} — ${company.name} solar installation`}
        className="absolute inset-0 -z-10 opacity-55"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900 via-forest-900/70 to-forest-900/35" />

      <div className="shell">
        <div className="max-w-3xl reveal">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="display mt-5 text-4xl text-white sm:text-6xl lg:text-7xl">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="text-lime-accent">{accent}</span>
              </>
            ) : null}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {intro}
            </p>
          )}
          {cta && (
            <ArrowButton href={cta.href} variant="dark" className="mt-9">
              {cta.label}
            </ArrowButton>
          )}
        </div>
      </div>
    </section>
  );
}

/** Closing conversion band, reused at the bottom of every page. */
export function CtaBand({
  title = "Ready to switch?",
  body = company.shortTagline,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-3 pb-3 sm:px-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-900 px-7 py-16 sm:px-14 sm:py-24">
        <Photo
          src="/images/commercial-roof-array.jpg"
          alt="Rows of solar panels on a commercial rooftop"
          className="absolute inset-0 -z-10 opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900 via-forest-900/85 to-forest-900/40" />

        <div className="max-w-2xl reveal">
          <h2 className="display text-4xl text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            {body}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ArrowButton href="/contact" variant="dark">
              Start Your Quote
            </ArrowButton>
            <ArrowButton href="/portfolio" variant="light">
              View Projects
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mint stat tiles from the Greenbacked reference. */
export function StatGrid({
  items,
  columns = 4,
}: {
  items: { value: string; label: string }[];
  columns?: 2 | 4;
}) {
  return (
    <div
      className={`grid gap-3 ${
        columns === 2 ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {items.map((stat) => (
        <div
          key={stat.label}
          className="reveal rounded-2xl bg-mint-200 px-5 py-6 sm:px-6"
        >
          <p className="display text-3xl text-ink sm:text-4xl">{stat.value}</p>
          <p className="mt-1.5 text-sm leading-snug text-forest-800/70">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
