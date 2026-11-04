import Link from "next/link";
import Photo from "./Photo";
import { PageHero } from "./sections";
import { company } from "@/lib/content";
import { legalDocs, type LegalDoc } from "@/lib/legal";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={doc.title}
        accent={doc.accent}
        intro={doc.intro}
        image="/images/office-view.jpg"
      />

      <section className="shell py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-8 overflow-hidden rounded-card">
              <Photo
                src="/images/office-view.jpg"
                alt="Chagika office in Nairobi"
                className="aspect-4/3"
                sizes="(min-width: 1024px) 25vw, 100vw"
              />
            </div>

            <div className="mb-8 rounded-2xl bg-mint-200 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                Last updated
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {doc.updated}
              </p>
            </div>

            <nav aria-label="On this page">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">
                On this page
              </p>
              <ol className="mt-5 space-y-2.5">
                {doc.sections.map((section, i) => (
                  <li key={section.heading}>
                    <a
                      href={`#s${i + 1}`}
                      className="text-sm text-forest-800/60 transition-colors hover:text-brand-600"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <nav aria-label="Other documents" className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">
                Other documents
              </p>
              <ul className="mt-5 space-y-2.5">
                {legalDocs
                  .filter((other) => other.slug !== doc.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={other.href}
                        className="text-sm text-forest-800/60 transition-colors hover:text-brand-600"
                      >
                        {other.navLabel}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-12">
            {doc.sections.map((section, i) => (
              <div
                key={section.heading}
                id={`s${i + 1}`}
                className="reveal scroll-mt-28"
              >
                <h2 className="text-2xl font-bold tracking-tight text-ink">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph, j) => (
                    <p
                      key={j}
                      className="text-[0.95rem] leading-relaxed text-forest-800/70"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <div className="rounded-card bg-mint-200 p-8">
              <p className="text-sm leading-relaxed text-forest-800/75">
                Questions about this document? Write to{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-brand-700 underline underline-offset-2"
                >
                  {company.email}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${company.phoneHref}`}
                  className="font-semibold text-brand-700 underline underline-offset-2"
                >
                  {company.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
