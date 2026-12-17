import type { Metadata } from "next";
import LoanCalculator from "@/components/LoanCalculator";
import Photo from "@/components/Photo";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { financing } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/financing",
  title: "KCB Solar Financing & Loan Calculator",
  description: financing.intro,
});

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow={financing.eyebrow}
        title="Solar Financing for"
        accent="Salaried Employees"
        intro={financing.intro}
        image="/images/rooftop-array-field.jpg"
        cta={{ label: "Access KCB Solar Finance", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="grid gap-3 sm:grid-cols-3">
          {financing.terms.map((term) => (
            <div key={term.label} className="reveal rounded-card bg-mint-200 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                {term.label}
              </p>
              <p className="display mt-4 text-3xl text-ink sm:text-4xl">
                {term.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Photo
            src="/images/consultation.jpg"
            alt="Working through a solar financing application"
            className="reveal min-h-72 rounded-card lg:min-h-full"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div className="reveal flex flex-col justify-center rounded-card bg-mint-200 p-9 sm:p-12">
            <Eyebrow>Sit down with us</Eyebrow>
            <SplitHeading
              lead="We prepare the"
              accent="paperwork with you"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <p className="mt-6 text-sm leading-relaxed text-forest-800/70">
              Pay slips, bank statements, ID and KRA PIN — we go through the
              bundle with you before it reaches the bank, so the application does
              not bounce back over a missing page.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="mb-12 max-w-xl reveal">
          <Eyebrow>Run the numbers</Eyebrow>
          <SplitHeading
            lead="See our comprehensive"
            accent="loan calculator"
            className="mt-5"
          />
        </div>
        <div className="reveal">
          <LoanCalculator />
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="max-w-xl reveal">
          <Eyebrow>Why Choose KCB Financing?</Eyebrow>
          <SplitHeading lead="Clean energy," accent="without the wait" className="mt-5" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {financing.why.map((item, i) => (
            <div
              key={item.title}
              className="reveal rounded-card bg-white p-8 ring-1 ring-forest-800/5"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3.5 text-xl font-bold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-forest-800/65">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="apply" className="shell scroll-mt-28 pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="reveal rounded-card bg-forest-800 p-9 sm:p-12">
            <Eyebrow tone="light">Eligibility Requirements</Eyebrow>
            <SplitHeading
              lead="What you"
              accent="need to apply"
              tone="light"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <ul className="mt-9 space-y-4">
              {financing.eligibility.map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lime-accent text-forest-900">
                    <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                      <path
                        d="m5 12 5 5L19 7"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-sm leading-relaxed text-white/75">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal flex flex-col justify-between rounded-card bg-mint-200 p-9 sm:p-12">
            <div>
              <Eyebrow>Secure Submission Gateway</Eyebrow>
              <SplitHeading
                lead="Submit documents"
                accent="securely"
                className="mt-5 text-3xl! sm:text-4xl!"
              />
              <p className="mt-6 text-sm leading-relaxed text-forest-800/70">
                Send your pay slips, bank statements, ID and KRA PIN through our
                secure gateway. Chagika clients get fast-tracked processing and
                quick approval, with up to 100% of the project cost financed by
                the bank.
              </p>
            </div>
            <ArrowButton href="/contact" variant="brand" className="mt-10 self-start">
              Access KCB Solar Finance
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand
        title="Finance it. Then forget the bill."
        body={financing.intro}
      />
    </>
  );
}
