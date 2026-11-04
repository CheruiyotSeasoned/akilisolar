import type { Metadata } from "next";
import Photo from "@/components/Photo";
import SurveyTrigger from "@/components/SurveyTrigger";
import { CtaBand, PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { residential } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/residential",
  title: "Residential Solar for Kenyan Homes",
  description: residential.intro,
});

const steps = [
  {
    title: "Home Configurator",
    body: "Tell us your roof, your appliances and your typical KPLC bill.",
  },
  {
    title: "Tailored Quote Generator",
    body: "We size panels, inverter and lithium storage around your real household load.",
  },
  {
    title: "Certified Installation",
    body: "Our certified engineers install, commission and insure the full system.",
  },
  {
    title: "Operation & Upkeep",
    body: "Long-term monitoring and maintenance keeps your yield where it should be.",
  },
];

export default function ResidentialPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential Power"
        title="Your Home, Powered by"
        accent="Intelligent Energy."
        intro={residential.intro}
        image="/images/roof-install-sunset.jpg"
        cta={{ label: "Start Your Quote", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6 reveal">
          <div className="max-w-xl">
            <Eyebrow>Why go solar at home</Eyebrow>
            <SplitHeading
              lead="Bright Energy for"
              accent="Bright Life"
              className="mt-5"
            />
          </div>
          <div className="flex items-center gap-3 rounded-full bg-mint-200 px-5 py-2.5">
            <span className="text-lime-accent" aria-hidden>
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-4 text-brand-500">
                <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
              </svg>
            </span>
            <span className="text-sm font-semibold text-ink">
              {residential.trust}
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {residential.benefits.map((item, i) => (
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

      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Photo
            src="/images/roof-install-sunset.jpg"
            alt="Kenyan home with a rooftop solar installation"
            className="reveal min-h-80 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />

          <div className="reveal rounded-card bg-mint-200 p-9 sm:p-12">
            <Eyebrow>How it works</Eyebrow>
            <SplitHeading
              lead="From survey to"
              accent="switch-on"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <ol className="mt-9 space-y-6">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest-800 text-sm font-bold text-lime-accent">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">{step.title}</h3>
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
      </section>

      <CtaBand
        title="Cut your KPLC bill by up to 90%."
        body="Reduce your bills with our grid-tie systems, and keep the lights on through blackouts with smart lithium-ion battery backup."
      />
    </>
  );
}
