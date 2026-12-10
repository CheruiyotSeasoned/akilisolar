import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import Photo from "@/components/Photo";
import { CtaBand, PageHero, StatGrid } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import {
  atAGlance,
  company,
  coverage,
  partners,
  solutions,
  standards,
  trackRecord,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About Us — Solar Engineers in Nairobi",
  description: company.about,
});

const process = [
  {
    title: "Site Survey",
    body: "We visit, measure the roof or ground, and record your real consumption rather than guessing from a bill.",
  },
  {
    title: "Engineered Design",
    body: "Panels, inverter and storage are sized to your actual load profile and local irradiance, then signed off by an engineer.",
  },
  {
    title: "Quotation & Financing",
    body: "You get a costed design. Where it helps, we prepare the KCB application with you before it reaches the bank.",
  },
  {
    title: "Installation",
    body: "Certified technicians install and wire the system, fully insured, with CCTV fitted around installation points.",
  },
  {
    title: "Commissioning",
    body: "The system is tested against safety and efficiency standards, and handed over with its documentation.",
  },
  {
    title: "Operation & Upkeep",
    body: "Long-term monitoring and scheduled maintenance keep the yield where the design said it would be.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company Profile"
        title="Driving the Solar"
        accent="Revolution in Kenya."
        intro={company.description}
        image="/images/team-roof-rails.jpg"
        cta={{ label: "Start Your Quote", href: "/contact" }}
      />

      {/* At a glance */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <Eyebrow>Who we are</Eyebrow>
            <SplitHeading
              lead="More than an"
              accent="installation"
              trail="company"
              className="mt-5"
            />
          </div>
          <div className="reveal space-y-5 text-[0.95rem] leading-relaxed text-forest-800/75">
            <p className="text-lg font-medium text-ink">{company.about}</p>
            <p>{company.tagline}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {atAGlance.map((item) => (
            <div
              key={item.label}
              className="reveal rounded-card bg-white p-7 ring-1 ring-forest-800/5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                {item.label}
              </p>
              <p className="mt-3 text-lg font-bold leading-snug text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / vision with imagery */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="reveal rounded-card bg-mint-200 p-9 sm:p-10">
            <Eyebrow>Our Mission</Eyebrow>
            <p className="display mt-5 text-2xl leading-tight text-ink">
              {company.mission}
            </p>
          </div>
          <Photo
            src="/images/panels-laid-out.jpg"
            alt="Solar modules laid out on a roof before mounting"
            className="reveal min-h-72 rounded-card"
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
          <div className="reveal rounded-card bg-forest-800 p-9 sm:p-10">
            <Eyebrow tone="light">Our Vision</Eyebrow>
            <p className="display mt-5 text-2xl leading-tight text-white">
              {company.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Track record */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-xl reveal">
          <Eyebrow>Our Track Record</Eyebrow>
          <SplitHeading
            lead="Engineering a"
            accent="Greener"
            trail="Future"
            className="mt-5"
          />
        </div>
        <StatGrid items={trackRecord} />
      </section>

      {/* What we do */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-12 max-w-xl reveal">
          <Eyebrow>What we do</Eyebrow>
          <SplitHeading lead="Our" accent="capabilities" className="mt-5" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item) => (
            <div
              key={item.slug}
              className="reveal overflow-hidden rounded-card bg-white p-3 ring-1 ring-forest-800/5"
            >
              <Photo
                src={item.image}
                alt={item.title}
                className="aspect-16/10 rounded-[1.35rem]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="px-3 pb-2 pt-5">
                <h3 className="text-lg font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-forest-800/60">
                  {item.blurb}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="bg-forest-900 py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-xl reveal">
            <Eyebrow tone="light">How we work</Eyebrow>
            <SplitHeading
              lead="Survey to"
              accent="switch-on"
              tone="light"
              className="mt-5"
            />
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <div
                key={step.title}
                className="reveal border-t border-white/12 pt-6"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-lime-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {[
              ["/images/technician-aligning-panel.jpg", "Technician setting a solar module into place"],
              ["/images/technician-commissioning.jpg", "Technician commissioning a hybrid inverter and battery bank"],
              ["/images/team-roof-install.jpg", "Chagika technicians fitting mounting brackets on a commercial roof"],
            ].map(([src, alt]) => (
              <Photo
                key={src}
                src={src}
                alt={alt}
                className="reveal aspect-4/3 rounded-card"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="reveal rounded-card bg-white p-9 ring-1 ring-forest-800/5 sm:p-11">
            <Eyebrow>Standards &amp; assurance</Eyebrow>
            <SplitHeading
              lead="What you"
              accent="can hold us to"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {standards.map((item, i) => (
                <div
                  key={item.title}
                  className="border-t border-forest-800/10 pt-5"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-brand-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-800/65">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Photo
            src="/images/technician-panel-level.jpg"
            alt="Engineer levelling a solar module during installation"
            className="reveal min-h-80 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
        </div>
      </section>

      {/* Coverage + partners */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="reveal rounded-card bg-mint-200 p-9 sm:p-11">
            <Eyebrow>Where we work</Eyebrow>
            <SplitHeading
              lead="Coverage"
              accent="areas"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <p className="mt-5 text-sm leading-relaxed text-forest-800/70">
              Areas we have delivered projects in to date.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {coverage.map((area) => (
                <li
                  key={area}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest-800"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal rounded-card bg-forest-800 p-9 sm:p-11">
            <Eyebrow tone="light">Who we work with</Eyebrow>
            <SplitHeading
              lead="Our"
              accent="partners"
              tone="light"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <div className="mt-8 space-y-6">
              {partners.map((partner) => (
                <div key={partner.name} className="border-t border-white/12 pt-5">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-lg font-bold text-white">
                      {partner.name}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-accent">
                      {partner.role}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {partner.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 reveal">
          <div className="max-w-xl">
            <Eyebrow>In the field</Eyebrow>
            <SplitHeading lead="Our" accent="work" className="mt-5" />
          </div>
          <ArrowButton href="/portfolio" variant="outline">
            View Projects
          </ArrowButton>
        </div>
        <Gallery />
      </section>

      <CtaBand />
    </>
  );
}
