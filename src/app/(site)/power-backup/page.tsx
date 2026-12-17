import type { Metadata } from "next";
import Photo from "@/components/Photo";
import SurveyTrigger from "@/components/SurveyTrigger";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { powerBackup } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/power-backup",
  title: "Power Backup & Batteries — Itel Power Go & Power Tanks",
  description:
    "Backup power and battery storage from Chagika: Itel Power Go portable units and Itel Power Tanks fixed banks, supplied and installed in Nairobi.",
});

export default function PowerBackupPage() {
  return (
    <>
      <PageHero
        eyebrow={powerBackup.eyebrow}
        title="Backup Power &"
        accent="Batteries"
        intro={powerBackup.tagline}
        image={powerBackup.image}
        cta={{ label: "Size My Backup", href: "/contact" }}
      />

      {/* ---------------- Intro ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>The Itel Power ranges</Eyebrow>
            <SplitHeading
              lead="Two ranges, one"
              accent="simple question"
              trail="— what must stay on?"
              className="mt-5"
            />
          </div>
          <p className="reveal text-[0.95rem] leading-relaxed text-forest-800/75 lg:pt-6">
            {powerBackup.intro}
          </p>
        </div>

        {/* ---------------- The two ranges ---------------- */}
        <div className="mt-16 space-y-4">
          {powerBackup.ranges.map((range, i) => (
            <article
              key={range.slug}
              id={range.slug}
              className={`reveal grid scroll-mt-28 overflow-hidden rounded-card bg-white ring-1 ring-forest-800/5 lg:grid-cols-[1fr_1.15fr] ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <Photo
                src={range.image}
                alt={range.name}
                className="min-h-64 lg:min-h-full"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />

              <div className="flex flex-col justify-center p-8 sm:p-11">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-mint-200 px-2.5 py-1 font-semibold text-brand-700">
                    {range.kicker}
                  </span>
                </div>

                <h2 className="display mt-5 text-3xl text-ink sm:text-4xl">
                  {range.name}
                </h2>
                <p className="mt-3 text-base font-medium text-forest-800/80">
                  {range.summary}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-forest-800/65">
                  {range.body}
                </p>

                <div className="mt-8 border-t border-forest-800/10 pt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                    Best for
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {range.bestFor.map((use) => (
                      <li
                        key={use}
                        className="flex items-start gap-2.5 text-sm text-forest-800/70"
                      >
                        <span
                          className="mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-brand-500"
                          aria-hidden
                        />
                        {use}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ArrowButton href="/contact">Enquire</ArrowButton>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- Why buy from us ---------------- */}
      <section className="bg-forest-900 py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-2xl reveal">
            <Eyebrow tone="light">Why Chagika</Eyebrow>
            <SplitHeading
              lead="Specified, installed and"
              accent="supported here"
              tone="light"
              className="mt-5"
            />
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {powerBackup.reasons.map((item) => (
              <div
                key={item.title}
                className="reveal rounded-card bg-white/5 p-8 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10"
              >
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Quote note ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="reveal rounded-card bg-mint-200 p-9 text-center sm:p-14">
          <h3 className="display text-3xl text-ink sm:text-4xl">
            Send us your load list
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-forest-800/70">
            {powerBackup.note}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <SurveyTrigger variant="brand">Request Survey</SurveyTrigger>
            <ArrowButton href="/shop" variant="outline">
              Browse the Shop
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand
        title="The grid goes down. You don't have to."
        body="Portable or fixed, standalone or solar-charged — we size the backup around what you actually need to keep running."
      />
    </>
  );
}
