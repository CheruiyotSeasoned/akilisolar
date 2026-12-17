import type { Metadata } from "next";
import Photo from "@/components/Photo";
import ProjectGrid from "@/components/ProjectGrid";
import { CtaBand, PageHero, StatGrid } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { featuredProject, projectCategories, trackRecord } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/portfolio",
  title: "Solar Projects Portfolio in Kenya",
  description: "Residential, commercial and industrial solar projects delivered by Chagika across Kenya.",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Engineering a"
        accent="Greener Future"
        intro="Residential backups, commercial grid-tie systems and industrial ground-mount arrays delivered across Kenya."
        image="/images/heater-pv-roof-walk.jpg"
        cta={{ label: "Start Your Quote", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="grid items-center gap-4 lg:grid-cols-2">
          <Photo
            src={featuredProject.image}
            alt={featuredProject.title}
            className="reveal aspect-4/3 rounded-card"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="reveal lg:pl-12">
            <Eyebrow>{featuredProject.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              {featuredProject.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-forest-800/70">
              {featuredProject.body}
            </p>
            <ArrowButton href={featuredProject.href} className="mt-9">
              Explore Chagika
            </ArrowButton>
          </div>
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-xl reveal">
          <Eyebrow>What we build</Eyebrow>
          <SplitHeading lead="Three" accent="disciplines" trail="one standard" className="mt-5" />
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {projectCategories.map((cat) => (
            <div key={cat.title} className="reveal rounded-card bg-mint-200 p-8">
              <h3 className="text-xl font-bold tracking-tight text-ink">
                {cat.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-forest-800/70">
                {cat.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-xl reveal">
          <Eyebrow>Selected work</Eyebrow>
          <SplitHeading lead="Recent" accent="installations" className="mt-5" />
        </div>
        <div className="reveal">
          <ProjectGrid />
        </div>
      </section>

      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-xl reveal">
          <Eyebrow>Our Track Record</Eyebrow>
          <SplitHeading lead="The numbers" accent="behind the work" className="mt-5" />
        </div>
        <StatGrid items={trackRecord} />
      </section>

      <CtaBand />
    </>
  );
}
