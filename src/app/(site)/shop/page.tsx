import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections";
import { ArrowBadge, ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { ProductCard } from "@/components/FeaturedSolutions";
import SurveyTrigger from "@/components/SurveyTrigger";
import { company, products, shopCategories, shopFeatured } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/shop",
  title: "Solar Panels, Inverters & Batteries",
  description: "Find solar hardware — panels, inverters, lithium storage and pumping kits from Chagika.",
});

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="Find Solar"
        accent="Hardware"
        intro={company.tagline}
        image="/images/stock-delivery.jpg"
        cta={{ label: "Talk to Sales", href: "/contact" }}
      />

      <section className="shell py-24 sm:py-32">
        <div className="max-w-xl reveal">
          <Eyebrow>Browse by category</Eyebrow>
          <SplitHeading lead="Hardware built for" accent="East Africa" className="mt-5" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {shopCategories.map((cat, i) => (
            <div
              key={cat.title}
              className={`reveal flex items-start justify-between gap-6 rounded-card p-9 transition-colors duration-300 ${
                i % 3 === 0
                  ? "bg-forest-800"
                  : "bg-mint-200 hover:bg-mint-300"
              }`}
            >
              <div>
                <h3
                  className={`text-xl font-bold tracking-tight ${
                    i % 3 === 0 ? "text-white" : "text-ink"
                  }`}
                >
                  {cat.title}
                </h3>
                <p
                  className={`mt-2.5 max-w-sm text-sm leading-relaxed ${
                    i % 3 === 0 ? "text-white/65" : "text-forest-800/70"
                  }`}
                >
                  {cat.body}
                </p>
              </div>
              <ArrowBadge
                className={
                  i % 3 === 0
                    ? "bg-lime-accent text-forest-900"
                    : "bg-forest-800 text-lime-accent"
                }
              />
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-xl reveal">
          <Eyebrow>{shopFeatured.eyebrow}</Eyebrow>
          <SplitHeading lead="In" accent="stock now" className="mt-5" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="mt-16 reveal rounded-card bg-white p-9 text-center ring-1 ring-forest-800/5 sm:p-14">
          <h3 className="display text-3xl text-ink sm:text-4xl">
            Need a full system, not just parts?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-forest-800/65">
            Our engineers size panels, inverter and storage around your actual
            load, then install, commission and insure the whole thing.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <SurveyTrigger>Request Survey</SurveyTrigger>
            <ArrowButton href="/financing" variant="outline">
              Access KCB Solar Finance
            </ArrowButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
