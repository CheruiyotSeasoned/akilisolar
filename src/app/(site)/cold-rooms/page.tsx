import type { Metadata } from "next";
import Photo from "@/components/Photo";
import SurveyTrigger from "@/components/SurveyTrigger";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { coldRooms } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/cold-rooms",
  title: "Solar Cold Rooms & Market Storage in Kenya",
  description:
    "Chagika builds solar-powered cold rooms and storage for markets, farms, fish landing sites and traders in Kenya — so stock keeps and prices hold.",
});

export default function ColdRoomsPage() {
  return (
    <>
      <PageHero
        eyebrow={coldRooms.eyebrow}
        title="Chagika"
        accent="Cold Rooms"
        intro={coldRooms.tagline}
        image={coldRooms.image}
        cta={{ label: "Request a Cold Room Survey", href: "/contact" }}
      />

      {/* ---------------- Why cold storage ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>Cold storage for markets</Eyebrow>
            <SplitHeading
              lead="Keep it cold,"
              accent="keep the price"
              className="mt-5"
            />
          </div>
          <p className="reveal text-[0.95rem] leading-relaxed text-forest-800/75 lg:pt-6">
            {coldRooms.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coldRooms.benefits.map((item, i) => (
            <div
              key={item.title}
              className={`reveal rounded-card p-8 ${
                i % 3 === 1
                  ? "bg-forest-800 text-white"
                  : "bg-white ring-1 ring-forest-800/5"
              }`}
            >
              <span
                className={`text-xs font-semibold tracking-[0.2em] ${
                  i % 3 === 1 ? "text-lime-accent" : "text-brand-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`mt-3.5 text-xl font-bold tracking-tight ${
                  i % 3 === 1 ? "text-white" : "text-ink"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  i % 3 === 1 ? "text-white/65" : "text-forest-800/65"
                }`}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Who we build for ---------------- */}
      <section className="bg-forest-900 py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-2xl reveal">
            <Eyebrow tone="light">Who we build for</Eyebrow>
            <SplitHeading
              lead="From a market stall to a"
              accent="packhouse"
              tone="light"
              className="mt-5"
            />
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coldRooms.useCases.map((item) => (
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

      {/* ---------------- How it works ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Photo
            src="/images/water-tower-array.jpg"
            alt="Solar array mounted above storage tanks"
            className="reveal min-h-80 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />

          <div className="reveal rounded-card bg-mint-200 p-9 sm:p-12">
            <Eyebrow>How it works</Eyebrow>
            <SplitHeading
              lead="From survey to"
              accent="setpoint"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <ol className="mt-9 space-y-6">
              {coldRooms.steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest-800 text-sm font-bold text-lime-accent">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-forest-800/70">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <SurveyTrigger variant="brand" className="mt-10">
              Request Survey
            </SurveyTrigger>
          </div>
        </div>

        <div className="mt-16 reveal rounded-card bg-white p-9 text-center ring-1 ring-forest-800/5 sm:p-14">
          <h3 className="display text-3xl text-ink sm:text-4xl">
            Sized around your daily volume
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-forest-800/65">
            {coldRooms.note}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ArrowButton href="/contact">Talk to Sales</ArrowButton>
            <ArrowButton href="/financing" variant="outline">
              Access KCB Solar Finance
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand
        title="Stop selling at closing-time prices."
        body="A solar cold room turns a same-day sale into a decision you get to make. Tell us your volumes and we will size one for you."
      />
    </>
  );
}
