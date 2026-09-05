import Photo from "./Photo";
import { ArrowButton, Eyebrow, SplitHeading } from "./ui";
import { products, shopFeatured } from "@/lib/content";

type Product = (typeof products)[number];

/** Wide card — used for the lead product so a single item still reads as designed. */
function FeatureCard({ product }: { product: Product }) {
  return (
    <article className="reveal grid overflow-hidden rounded-card bg-white ring-1 ring-forest-800/5 lg:grid-cols-[1fr_1.15fr]">
      <Photo
        src={product.image}
        alt={product.name}
        className="min-h-64 lg:min-h-full"
        sizes="(min-width: 1024px) 45vw, 100vw"
      />

      <div className="flex flex-col justify-center p-8 sm:p-11">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-mint-200 px-2.5 py-1 font-semibold text-brand-700">
            {product.category}
          </span>
          <span className="text-forest-800/45">{product.variant}</span>
        </div>

        <h3 className="display mt-5 text-3xl text-ink sm:text-4xl">
          {product.name}
        </h3>

        <p className="mt-5 text-sm leading-relaxed text-forest-800/65">
          {product.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-forest-800/10 pt-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
              From
            </p>
            <p className="display mt-1.5 text-3xl text-ink">{product.price}</p>
          </div>
          <ArrowButton href="/contact">Enquire</ArrowButton>
        </div>
      </div>
    </article>
  );
}

/** Compact card — used when several products are listed side by side. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-card bg-white p-3 ring-1 ring-forest-800/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest-900/10">
      <div className="relative">
        <Photo
          src={product.image}
          alt={product.name}
          className="aspect-4/3 rounded-[1.35rem]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-800">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-2 pt-5">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-forest-800/60">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-4 pt-4">
          <p className="display text-xl text-ink">{product.price}</p>
          <ArrowButton href="/contact" variant="outline">
            Enquire
          </ArrowButton>
        </div>
      </div>
    </article>
  );
}

/**
 * "Featured Solutions" band. Leads with a wide card, then grids any extras, so
 * it looks deliberate whether there is one product or a dozen.
 */
export default function FeaturedSolutions() {
  const [lead, ...rest] = products;
  if (!lead) return null;

  return (
    <section className="shell pb-24 sm:pb-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 reveal">
        <div className="max-w-xl">
          <Eyebrow>{shopFeatured.eyebrow}</Eyebrow>
          <SplitHeading
            lead="Featured"
            accent="Solutions"
            className="mt-5"
          />
        </div>
        <ArrowButton href={shopFeatured.cta.href} variant="outline">
          {shopFeatured.cta.label}
        </ArrowButton>
      </div>

      <FeatureCard product={lead} />

      {rest.length > 0 && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
