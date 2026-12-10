import type { Metadata } from "next";
import { PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { company, contactServices } from "@/lib/content";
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

const fieldClass =
  "w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors placeholder:text-forest-800/35 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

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

            <form className="mt-9 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-ink"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Jane Wanjiru"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-semibold text-ink"
                >
                  Service Required
                </label>
                <select id="service" name="service" className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {contactServices.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-ink"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Roof type, current monthly KPLC bill, and what you want the system to do."
                  className={`${fieldClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-500 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Send Message
                <span className="grid size-8 place-items-center rounded-full bg-white text-brand-600 transition-transform duration-300 group-hover:rotate-45">
                  <svg viewBox="0 0 24 24" fill="none" className="size-4">
                    <path
                      d="M7 17 17 7M8 7h9v9"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
