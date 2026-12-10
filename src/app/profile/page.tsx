import type { Metadata } from "next";
import Photo from "@/components/Photo";
import ProfileDeck from "@/components/ProfileDeck";
import { CtaBand, PageHero, StatGrid } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import {
  atAGlance,
  company,
  companyProfile,
  coverage,
  profileDeck,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/profile",
  title: "Company Profile — Chagika Energy",
  description:
    "Chagika Energy at a glance: who we are, our vision and mission, the solar solutions we deliver, and the sectors we serve across Kenya.",
});

export default function ProfilePage() {
  return (
    <>
      <PageHero
        eyebrow={companyProfile.eyebrow}
        title="Chagika Energy —"
        accent={companyProfile.tagline}
        intro={companyProfile.intro.body[0]}
        image="/images/solar-water-heaters-roof.jpg"
        cta={{ label: "Talk to Us", href: "/contact" }}
      />

      {/* The profile deck itself */}
      <section className="shell py-20 sm:py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>The profile</Eyebrow>
            <SplitHeading
              lead="Chagika Energy,"
              accent="page by page"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <a
              href={profileDeck.pdf}
              target="_blank"
              rel="noopener"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-900 sm:flex-none sm:py-2.5"
            >
              Open the PDF
            </a>
            <a
              href={profileDeck.pdf}
              download
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-mint-200 px-5 py-3 text-sm font-semibold text-forest-800 transition-colors hover:bg-mint-300 sm:flex-none sm:py-2.5"
            >
              Download
              <span className="hidden sm:inline">({profileDeck.pdfSize})</span>
            </a>
          </div>
        </div>

        <div className="mt-9">
          <ProfileDeck />
        </div>
      </section>

      {/* Introduction */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Introduction</Eyebrow>
            <SplitHeading
              lead="Understanding"
              accent="solar energy"
              className="mt-5"
            />
            <dl className="mt-10 space-y-4">
              {[
                ["Presented by", companyProfile.presenter],
                ["Serving Kenya since", companyProfile.since],
                ["Head office", company.shortAddress],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-6 border-t border-forest-800/10 pt-4"
                >
                  <dt className="text-sm text-forest-800/55">{label}</dt>
                  <dd className="text-right text-sm font-semibold text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal space-y-5">
            {companyProfile.intro.body.map((para) => (
              <p
                key={para.slice(0, 24)}
                className="text-base leading-relaxed text-forest-800/70"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="px-3 sm:px-5">
        <div className="rounded-[2rem] bg-forest-900 px-7 py-20 sm:px-14 sm:py-24">
          <div className="shell">
            <div className="max-w-xl reveal">
              <Eyebrow tone="light">Vision &amp; mission</Eyebrow>
              <h2 className="display mt-5 text-4xl text-white sm:text-5xl">
                What we are building
                <span className="text-lime-accent"> towards</span>
              </h2>
            </div>

            <div className="mt-14 grid gap-4 lg:grid-cols-2">
              {[
                ["Company vision", companyProfile.vision],
                ["Mission", companyProfile.mission],
              ].map(([title, body]) => (
                <div
                  key={title}
                  className="reveal rounded-card bg-white/5 p-6 ring-1 ring-white/10 sm:p-11"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-lime-accent">
                    {title}
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed text-white/80">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How solar works */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Photo
            src="/images/panel-rows-closeup.jpg"
            alt="Solar modules on a rooftop array"
            className="reveal min-h-80 rounded-card lg:min-h-[26rem]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div className="reveal">
            <Eyebrow>How solar energy works</Eyebrow>
            <SplitHeading
              lead="Harnessing the"
              accent="power of the sun"
              className="mt-5"
            />
            <ol className="mt-10 space-y-6">
              {companyProfile.howItWorks.steps.map((step, i) => (
                <li key={step} className="flex gap-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint-200 text-sm font-bold text-brand-700">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-base leading-relaxed text-forest-800/70">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Our solar solutions */}
      <section className="shell pb-24 sm:pb-32">
        <div className="max-w-xl reveal">
          <Eyebrow>Our solar solutions</Eyebrow>
          <SplitHeading
            lead="What we"
            accent="supply and install"
            className="mt-5"
          />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {companyProfile.offerings.map((item, i) => (
            <div
              key={item.title}
              className="reveal rounded-card bg-white p-6 ring-1 ring-forest-800/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-forest-900/5 sm:p-11"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-forest-800/65">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-mint-100 py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-xl reveal">
            <Eyebrow>Benefits of solar energy</Eyebrow>
            <SplitHeading
              lead="Why customers"
              accent="make the switch"
              className="mt-5"
            />
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {companyProfile.benefits.map((item) => (
              <div
                key={item.title}
                className="reveal border-t border-forest-800/15 pt-5"
              >
                <h3 className="text-lg font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-forest-800/65">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors we serve */}
      <section className="shell py-24 sm:py-32">
        <div className="max-w-xl reveal">
          <Eyebrow>Where we work</Eyebrow>
          <SplitHeading
            lead="Sectors"
            accent="we serve"
            className="mt-5"
          />
          <p className="mt-6 text-base leading-relaxed text-forest-800/70">
            Installations delivered for homes, institutions and businesses —
            every photo below is from a Chagika site.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {companyProfile.sectors.map((sector) => (
            <figure
              key={sector.title}
              className="reveal group relative overflow-hidden rounded-card"
            >
              <Photo
                src={sector.image}
                alt={sector.alt}
                className="aspect-4/5 transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-900/90 to-transparent px-3.5 pb-3.5 pt-12 text-xs font-semibold text-white sm:px-5 sm:pb-5 sm:pt-14 sm:text-sm">
                {sector.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* At a glance + coverage */}
      <section className="shell pb-24 sm:pb-32">
        <div className="reveal rounded-card bg-forest-900 p-6 sm:p-14">
          <Eyebrow tone="light">At a glance</Eyebrow>
          <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {atAGlance.map((fact) => (
              <div key={fact.label} className="border-t border-white/12 pt-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                  {fact.label}
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-white/12 pt-8">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">
              Areas covered
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {coverage.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-white/8 px-4 py-1.5 text-sm text-white/80"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <StatGrid
            items={[
              { value: companyProfile.since, label: "Serving Kenya since" },
              { value: "500+", label: "Installations delivered" },
              { value: "5 MW+", label: "Clean capacity" },
              { value: "8", label: "Sectors served" },
            ]}
          />
        </div>
      </section>

      {/* Contact */}
      <section className="shell pb-24 sm:pb-32">
        <div className="reveal grid gap-6 rounded-card bg-mint-200 p-6 sm:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow>Further information</Eyebrow>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Talk to Chagika
            </h2>
            <dl className="mt-9 space-y-3 text-sm">
              {[
                ["Phone", company.phone, `tel:${company.phoneHref}`],
                ["Email", company.email, `mailto:${company.email}`],
                ["Address", company.address, null],
                ["Hours", company.hours, null],
              ].map(([label, value, href]) => (
                <div key={label as string} className="flex gap-4">
                  <dt className="w-20 shrink-0 text-forest-800/55">{label}</dt>
                  <dd className="font-semibold text-ink">
                    {href ? (
                      <a className="hover:text-brand-600" href={href as string}>
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ArrowButton href="/contact" variant="brand">
              Start Your Quote
            </ArrowButton>
            <ArrowButton href="/portfolio" variant="outline">
              View Projects
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
