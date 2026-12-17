import type { Metadata } from "next";
import Link from "next/link";
import FeaturedSolutions from "@/components/FeaturedSolutions";
import Gallery from "@/components/Gallery";
import Photo from "@/components/Photo";
import { CtaBand, StatGrid } from "@/components/sections";
import { ArrowBadge, ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import {
  company,
  differentiators,
  featuredProject,
  heroStats,
  news,
  projectCategories,
  residential,
  solutions,
  trackRecord,
} from "@/lib/content";

// Title and social tags come from the root layout defaults.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative isolate flex min-h-screen flex-col justify-end overflow-hidden pb-6 pt-36">
        <Photo
          src="/images/solar-water-heaters-roof.jpg"
          alt="Phoenix solar water heaters installed on a rooftop above the Kenyan highlands"
          className="absolute inset-0 -z-10"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900 via-forest-900/70 to-forest-900/50" />

        {/* Vertical social rail, as in the Auron reference */}
        <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 xl:block">
          <div className="flex flex-col items-center gap-8 [writing-mode:vertical-rl]">
            {["Facebook", "Instagram", "X-Twitter"].map((s) => (
              <span
                key={s}
                className="text-xs font-medium tracking-[0.2em] text-lime-accent/80"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="shell">
          <div className="max-w-4xl">
           
            <h1 className="display  text-5xl text-white sm:text-7xl lg:text-[5.5rem]">
              Powering a{" "}
              <span className="text-lime-accent">Sustainable</span> Future
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {company.tagline}
            </p>
            <ArrowButton href="/contact" variant="dark" className="mt-9">
              Start Your Quote
            </ArrowButton>
          </div>

          {/* Overlapping dark stat card */}
          <div className="relative isolate mt-14 overflow-hidden rounded-[2rem] lg:mt-20">
            {/* Solar plant imagery sits behind the feature panel rather than a flat fill */}
            <Photo
              src="/images/panel-rows-closeup.jpg"
              alt="Close view of solar modules installed by Chagika"
              className="absolute inset-0 -z-10"
              sizes="(min-width: 1024px) 80vw, 100vw"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900/95 via-forest-900/85 to-forest-800/80" />

            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-52 p-5">
                <p className="absolute left-9 top-9 z-10 text-sm font-semibold text-lime-accent">
                  Cost-Effective Solutions
                </p>
                <Photo
                  src="/images/technician-aligning-panel.jpg"
                  alt="Technician setting a solar module into place"
                  className="h-full min-h-52 rounded-[1.5rem]"
                  sizes="(min-width: 1024px) 35vw, 100vw"
                />
              </div>

              <div className="flex flex-col justify-center gap-8 p-8 sm:p-11">
                <p className="display text-3xl text-white sm:text-4xl">
                  Your <span className="text-brand-400">trusted partner</span> in
                  renewable energy solutions.
                </p>
                <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                  {heroStats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="display text-2xl text-lime-accent sm:text-3xl">
                        {stat.value}
                      </dd>
                      <p className="mt-1 text-xs text-white/55">{stat.label}</p>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>About Chagika</Eyebrow>
            <SplitHeading
              lead="Powering a"
              accent="Cleaner,"
              trail="Smarter Future"
              className="mt-5"
            />
            <div className="mt-10">
              <StatGrid items={trackRecord.slice(0, 2)} columns={2} />
            </div>
          </div>

          <div className="reveal space-y-5 text-[0.95rem] leading-relaxed text-forest-800/75 lg:pt-14">
            <p className="text-lg font-medium text-ink">{company.about}</p>
            <p>{company.description}</p>
            <p>
              <span className="font-semibold text-ink">Our mission:</span>{" "}
              {company.mission}
            </p>
            <p>
              <span className="font-semibold text-ink">Our vision:</span>{" "}
              {company.vision}
            </p>
            <ArrowButton href="/about" variant="brand" className="mt-3">
              Learn How It Works
            </ArrowButton>
          </div>
        </div>
      </section>

      {/* ---------------- Solutions ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mx-auto max-w-2xl text-center reveal">
          <SplitHeading
            lead="Track your"
            accent="solar performance"
            trail="in real time"
          />
          <div className="mt-8 flex justify-center">
            <ArrowButton href="/contact">Get Free Quote</ArrowButton>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.slice(0, 3).map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="group reveal overflow-hidden rounded-card bg-white p-3 shadow-sm ring-1 ring-forest-800/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest-900/10"
            >
              <Photo
                src={item.image}
                alt={item.title}
                className="aspect-4/3 rounded-[1.35rem]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-5">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-forest-800/60">
                    {item.blurb}
                  </p>
                </div>
                <ArrowBadge className="mt-0.5 bg-mint-200 text-brand-700" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {solutions.slice(3).map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="group reveal flex items-center justify-between gap-6 rounded-card bg-mint-200 px-7 py-7 transition-colors duration-300 hover:bg-mint-300"
            >
              <div>
                <h3 className="text-lg font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-sm text-sm leading-snug text-forest-800/65">
                  {item.blurb}
                </p>
              </div>
              <ArrowBadge className="bg-forest-800 text-lime-accent" />
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- Bento: bright energy / built to last ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="reveal flex flex-col justify-between rounded-card bg-mint-200 p-8 sm:p-10">
            <div>
              <h3 className="display text-3xl text-ink sm:text-4xl">
                Bright Energy for Bright Life
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-forest-800/70">
                {residential.intro} Our solar systems are not just panels — they
                are smart energy tools designed to optimize your power use. With
                real-time monitoring, intelligent battery usage and grid
                integration, you are always in control of your energy.
              </p>
            </div>
            <ArrowButton href="/residential" variant="brand" className="mt-10 self-start">
              Learn How It Works
            </ArrowButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Photo
              src="/images/finished-array-red-roof.jpg"
              alt="Home fitted with a rooftop solar array"
              className="reveal min-h-64 rounded-card sm:min-h-full"
              sizes="(min-width: 640px) 35vw, 100vw"
            />
            <div className="reveal flex flex-col justify-between rounded-card bg-mint-200 p-8 sm:p-10">
              <div>
                <h3 className="display text-3xl text-ink sm:text-4xl">
                  Built to Last. Backed for Life.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-forest-800/70">
                  Tier-1 modules, certified engineering and fully insured
                  installations — with CCTV fitted around installation points for
                  enhanced security.
                </p>
              </div>
              <ArrowButton href="/about" variant="brand" className="mt-10 self-start">
                See Warranty Details
              </ArrowButton>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Why us ---------------- */}
      <section className="bg-forest-900 py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-2xl reveal">
            <Eyebrow tone="light">Why Chagika</Eyebrow>
            <SplitHeading
              lead="Engineering a"
              accent="Greener"
              trail="Future"
              tone="light"
              className="mt-5"
            />
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, i) => (
              <div key={item.title} className="reveal border-t border-white/12 pt-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-lime-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Featured project ---------------- */}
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

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {projectCategories.map((cat) => (
                <div key={cat.title} className="rounded-2xl bg-mint-100 p-5">
                  <p className="text-sm font-bold text-ink">{cat.title}</p>
                  <p className="mt-1.5 text-xs leading-snug text-forest-800/65">
                    {cat.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <ArrowButton href={featuredProject.href}>
                Explore Chagika
              </ArrowButton>
              <ArrowButton href="/portfolio" variant="outline">
                View Projects
              </ArrowButton>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Track record ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-xl reveal">
          <Eyebrow>Our Track Record</Eyebrow>
          <SplitHeading lead="Numbers that" accent="hold up" className="mt-5" />
        </div>
        <StatGrid items={trackRecord} />
      </section>

      {/* ---------------- Gallery ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 reveal">
          <div className="max-w-xl">
            <Eyebrow>In the field</Eyebrow>
            <SplitHeading lead="Our" accent="work" trail="on site" />
          </div>
          <ArrowButton href="/about" variant="outline">
            Company Profile
          </ArrowButton>
        </div>
        <Gallery limit={8} />
      </section>

      {/* ---------------- Featured Solutions ---------------- */}
      <FeaturedSolutions />

      {/* ---------------- News ---------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6 reveal">
          <div className="max-w-xl">
            <Eyebrow>{news.eyebrow}</Eyebrow>
            <SplitHeading lead="Solar" accent="Pulse" className="mt-5" />
            <p className="mt-4 text-sm leading-relaxed text-forest-800/70">
              {news.intro}
            </p>
          </div>
          <ArrowButton href="/news" variant="outline">
            All updates
          </ArrowButton>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {news.posts.map((post) => (
            <article
              key={post.title}
              className="reveal flex flex-col overflow-hidden rounded-card bg-white p-3 ring-1 ring-forest-800/5 transition-shadow hover:shadow-lg hover:shadow-forest-900/8"
            >
              <Photo
                src={post.image}
                alt={post.title}
                className="aspect-16/10 rounded-[1.35rem]"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="mt-5 flex items-center gap-2 px-3 text-xs">
                <span className="rounded-full bg-mint-200 px-2.5 py-1 font-semibold text-brand-700">
                  {post.category}
                </span>
                <span className="text-forest-800/45">{post.date}</span>
              </div>
              <h3 className="mt-4 px-3 text-lg font-bold tracking-tight text-ink">
                {post.title}
              </h3>
              <p className="mt-2 px-3 pb-3 text-sm leading-relaxed text-forest-800/60">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
