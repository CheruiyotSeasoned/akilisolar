import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { company } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/career",
  title: "Careers in Solar Engineering",
  description: `Join Chagika. ${company.mission}`,
});

const roles = [
  {
    title: "Solar Technician",
    dept: "Technical Operations",
    location: "Nairobi",
    body: "Precision installations and system maintenance across residential and commercial sites.",
  },
  {
    title: "Field Technician",
    dept: "Technical Operations",
    location: "Kiambu / Nairobi",
    body: "Ensure installations meet safety and efficiency standards on every commissioning.",
  },
  {
    title: "Sales Executive",
    dept: "Sales",
    location: "Nairobi",
    body: "Customer relations and customized solar energy solutions for homes and businesses.",
  },
  {
    title: "Business Developer",
    dept: "Growth",
    location: "East Africa",
    body: "Expand our renewable energy presence across East Africa through strategic partnerships.",
  },
];

const values = [
  {
    title: "Engineering first",
    body: "Every system is designed and signed off by engineers, not sold from a catalogue.",
  },
  {
    title: "Built to last",
    body: "Tier-1 hardware, insured installations and long-term monitoring on every job.",
  },
  {
    title: "Local knowledge",
    body: "Systems tuned to local irradiance, roof pitch and real household load profiles.",
  },
];

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Us"
        title="Build the region's"
        accent="clean energy future."
        intro={company.mission}
        image="/images/team-roof-rails.jpg"
        cta={{ label: "Get in Touch", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="max-w-xl reveal">
          <Eyebrow>How we work</Eyebrow>
          <SplitHeading lead="What we" accent="stand for" className="mt-5" />
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="reveal rounded-card bg-mint-200 p-8">
              <h3 className="text-xl font-bold tracking-tight text-ink">
                {value.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-forest-800/70">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Photo
            src="/images/technician-wiring-batteries.jpg"
            alt="Chagika technician wiring a battery bank on site"
            className="reveal min-h-72 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
          <div className="reveal flex flex-col justify-center rounded-card bg-mint-200 p-9 sm:p-12">
            <Eyebrow>Life here</Eyebrow>
            <SplitHeading
              lead="Engineers, not"
              accent="box-shifters"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <p className="mt-6 text-sm leading-relaxed text-forest-800/70">
              Every system we ship is designed, installed and signed off by our
              own people. You will size real arrays, stand on real roofs, and see
              the meter turn the other way.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="max-w-xl reveal">
          <Eyebrow>Open roles</Eyebrow>
          <SplitHeading lead="Where you" accent="could fit" className="mt-5" />
        </div>

        <ul className="mt-12 space-y-3">
          {roles.map((role) => (
            <li
              key={role.title}
              className="reveal flex flex-col gap-5 rounded-card bg-white p-8 ring-1 ring-forest-800/5 transition-shadow hover:shadow-lg hover:shadow-forest-900/8 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-mint-200 px-2.5 py-1 font-semibold text-brand-700">
                    {role.dept}
                  </span>
                  <span className="text-forest-800/45">{role.location}</span>
                </div>
                <h3 className="mt-3.5 text-xl font-bold tracking-tight text-ink">
                  {role.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest-800/65">
                  {role.body}
                </p>
              </div>
              <ArrowButton href="/contact" variant="outline" className="shrink-0">
                Apply
              </ArrowButton>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Not seeing your role?"
        body="Send us your CV anyway. We are always looking for people who want to put clean energy on more roofs."
      />
    </>
  );
}
