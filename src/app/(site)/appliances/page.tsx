import type { Metadata } from "next";
import Photo from "@/components/Photo";
import SurveyTrigger from "@/components/SurveyTrigger";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowBadge, ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { appliances } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/appliances",
  title: "Solar Appliances — Fridges, Freezers & More",
  description:
    "Solar fridges, chest freezers, fans, TVs, lighting and pumps from Chagika — DC and low-draw appliances specified to run on a solar system in Kenya.",
});

export default function AppliancesPage() {
  return (
    <>
      <PageHero
        eyebrow={appliances.eyebrow}
        title="Appliances That"
        accent="Run On Sun"
        intro={appliances.tagline}
        image={appliances.image}
        cta={{ label: "Ask For Prices", href: "/contact" }}
      />

      {/* ---------------- Intro ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>Why the appliance matters</Eyebrow>
            <SplitHeading
              lead="The appliance sets the"
              accent="size of the system"
              className="mt-5"
            />
          </div>
          <p className="reveal text-[0.95rem] leading-relaxed text-forest-800/75 lg:pt-6">
            {appliances.intro}
          </p>
        </div>

        {/* ---------------- Categories ---------------- */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {appliances.categories.map((item, i) => (
            <div
              key={item.title}
              className={`reveal flex items-start justify-between gap-6 rounded-card p-9 transition-colors duration-300 ${
                i % 3 === 0 ? "bg-forest-800" : "bg-mint-200 hover:bg-mint-300"
              }`}
            >
              <div>
                <h3
                  className={`text-xl font-bold tracking-tight ${
                    i % 3 === 0 ? "text-white" : "text-ink"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 max-w-sm text-sm leading-relaxed ${
                    i % 3 === 0 ? "text-white/65" : "text-forest-800/70"
                  }`}
                >
                  {item.body}
                </p>
              </div>
              <ArrowBadge
                className={
                  i % 3 === 0
                    ? "bg-lime-accent text-forest-900"
                    : "bg-forest-800 text-lime-accent"
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Buying advice ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal rounded-card bg-forest-900 p-9 sm:p-12">
            <Eyebrow tone="light">Before you buy</Eyebrow>
            <SplitHeading
              lead="Cheaper appliance,"
              accent="dearer system"
              tone="light"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <div className="mt-9 space-y-7">
              {appliances.advice.map((item, i) => (
                <div key={item.title} className="flex gap-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime-accent text-sm font-bold text-forest-900">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <ArrowButton href="/contact" variant="light" className="mt-10">
              Check My System
            </ArrowButton>
          </div>

          <Photo
            src="/images/technician-wiring-batteries.jpg"
            alt="Technician wiring a battery bank for an appliance load"
            className="reveal min-h-80 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>

        <div className="mt-16 reveal rounded-card bg-white p-9 text-center ring-1 ring-forest-800/5 sm:p-14">
          <h3 className="display text-3xl text-ink sm:text-4xl">
            Tell us what you need to run
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-forest-800/65">
            {appliances.note}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <SurveyTrigger>Request Survey</SurveyTrigger>
            <ArrowButton href="/power-backup" variant="outline">
              See Backup & Batteries
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand
        title="Run the fridge, not the generator."
        body="We specify appliances and the system together, so nothing is sold into a setup that cannot carry it."
      />
    </>
  );
}
