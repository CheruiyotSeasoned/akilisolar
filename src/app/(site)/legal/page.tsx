import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowBadge, Eyebrow, SplitHeading } from "@/components/ui";
import { company } from "@/lib/content";
import { legalDocs } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/legal",
  title: "Legal & Policies",
  description: `Terms, privacy, warranty, returns, safety and environmental policies for ${company.name}.`,
});

export default function LegalIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms &"
        accent="Policies"
        intro={`The documents that govern how ${company.name} quotes, installs, supports and protects your project.`}
        image="/images/office-view.jpg"
      />

      <section className="shell py-24 sm:py-32">
        <div className="mb-12 max-w-xl reveal">
          <Eyebrow>All documents</Eyebrow>
          <SplitHeading lead="Everything in" accent="one place" className="mt-5" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {legalDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={doc.href}
              className="group reveal flex items-start justify-between gap-6 rounded-card bg-white p-8 ring-1 ring-forest-800/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10"
            >
              <div>
                <h2 className="text-xl font-bold tracking-tight text-ink">
                  {doc.navLabel}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-forest-800/65">
                  {doc.summary}
                </p>
                <p className="mt-4 text-xs text-forest-800/40">
                  Updated {doc.updated} · {doc.sections.length} sections
                </p>
              </div>
              <ArrowBadge className="mt-1 shrink-0 bg-mint-200 text-brand-700" />
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-card bg-mint-200 p-8 reveal">
          <p className="text-sm leading-relaxed text-forest-800/75">
            Anything unclear in these documents? Write to{" "}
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
      </section>

      <CtaBand />
    </>
  );
}
