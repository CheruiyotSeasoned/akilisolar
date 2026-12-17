import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { commercial } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/commercial",
  title: "Commercial & Industrial Solar in Kenya",
  description: commercial.intro,
});

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial & Industrial"
        title="Tailored Solar Solutions for"
        accent="Commercial Excellence."
        intro={commercial.intro}
        image="/images/commercial-roof-array.jpg"
        cta={{ label: "Start Your Quote", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="grid gap-4 sm:grid-cols-2">
          {commercial.features.map((feature) => (
            <div
              key={feature}
              className="reveal flex items-center gap-4 rounded-card bg-mint-200 px-8 py-7"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-800 text-lime-accent">
                <svg viewBox="0 0 24 24" fill="none" className="size-5">
                  <path
                    d="M12 3 4.5 6v6c0 4.4 3.2 8.3 7.5 9 4.3-.7 7.5-4.6 7.5-9V6L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m9 12 2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="text-lg font-bold tracking-tight text-ink">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="max-w-2xl reveal">
          <Eyebrow>Industries we power</Eyebrow>
          <SplitHeading
            lead="Business-centric"
            accent="solar engineering"
            className="mt-5"
          />
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commercial.industries.map((item, i) => (
            <div
              key={item.title}
              className={`reveal rounded-card p-7 transition-transform duration-300 hover:-translate-y-1.5 ${
                i % 4 === 0
                  ? "bg-forest-800 text-white"
                  : "bg-white ring-1 ring-forest-800/5"
              }`}
            >
              <span
                className={`text-xs font-semibold tracking-[0.2em] ${
                  i % 4 === 0 ? "text-lime-accent" : "text-brand-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`mt-3.5 text-lg font-bold leading-tight tracking-tight ${
                  i % 4 === 0 ? "text-white" : "text-ink"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  i % 4 === 0 ? "text-white/65" : "text-forest-800/65"
                }`}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal rounded-card bg-mint-200 p-9 sm:p-12">
            <Eyebrow>Solar Water Pumping</Eyebrow>
            <SplitHeading
              lead="Power for"
              accent="modern farming"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <p className="mt-6 text-sm leading-relaxed text-forest-800/70">
              Solar-powered irrigation and greenhouse systems for modern,
              efficient farming — pumps, controllers and irrigation kits sized to
              your borehole and acreage.
            </p>
          </div>
          <Photo
            src="/images/solar-pump.jpg"
            alt="Solar-powered borehole pump ready for installation"
            className="reveal min-h-72 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </section>

      <CtaBand
        title="Cut overhead. Stay online."
        body="Custom grid-tie systems for businesses looking to slash monthly KPLC bills significantly, with backup that carries you through grid failures."
      />
    </>
  );
}
