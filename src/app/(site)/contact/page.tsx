import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { company } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact Us — Nairobi Solar Installers",
  description: `Talk to Chagika — ${company.address}. ${company.phone}.`,
});

const details = [
  { label: "Headquarters", value: company.address },
  { label: "Phone", value: company.phone, href: `tel:${company.phoneHref}`, note: company.hours },
  { label: "Email", value: company.email, href: `mailto:${company.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's put solar on"
        accent="your roof."
        intro={company.description}
        image="/images/tiled-roof-heater-pv.jpg"
      />

      <section className="shell py-24 sm:py-32">
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal flex flex-col justify-between rounded-card bg-forest-800 p-9 sm:p-11">
            <div>
              <Eyebrow tone="light">Reach us</Eyebrow>
              <SplitHeading
                lead="Talk to an"
                accent="engineer"
                tone="light"
                className="mt-5 text-3xl! sm:text-4xl!"
              />

              <dl className="mt-11 space-y-8">
                {details.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-accent">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-base text-white/85">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="transition-colors hover:text-lime-accent"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                      {item.note && (
                        <span className="mt-1 block text-xs text-white/45">
                          {item.note}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-12 text-sm leading-relaxed text-white/50">
              {company.shortTagline}
            </p>
          </div>

          <div className="reveal rounded-card bg-white p-9 ring-1 ring-forest-800/5 sm:p-12">
            <h2 className="display text-3xl text-ink sm:text-4xl">
              Request a survey
            </h2>
            <p className="mt-3 text-sm text-forest-800/60">
              Tell us about the site and we will come back with a tailored quote.
            </p>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
