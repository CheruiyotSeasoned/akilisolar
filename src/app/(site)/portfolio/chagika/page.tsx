import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { CtaBand } from "@/components/sections";
import { ArrowButton, Eyebrow, SplitHeading } from "@/components/ui";
import { chagika } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/portfolio/chagika",
  title: "Chagika Booths — Solar Phone Charging",
  description: chagika.summary,
});

export default function ChagikaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden pb-14 pt-40 sm:pb-20">
        <Photo
          src="/images/chagika-booth-launch.jpg"
          alt="Solar panels on grass, as used on Chagika Booths"
          className="absolute inset-0 -z-10"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900 via-forest-900/80 to-forest-900/50" />

        <div className="shell">
          <Link
            href="/portfolio"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-lime-accent"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="M19 12H5m6-6-6 6 6 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to portfolio
          </Link>

          <div className="max-w-3xl">
            <Eyebrow tone="light">{chagika.eyebrow}</Eyebrow>
            <h1 className="display mt-5 text-5xl text-white sm:text-7xl">
              {chagika.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-lime-accent">
              {chagika.tagline}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
              {chagika.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="shell -mt-10 pb-24 sm:pb-32">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {chagika.facts.map((fact) => (
            <div
              key={fact.label}
              className="reveal rounded-2xl bg-mint-200 px-6 py-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                {fact.label}
              </p>
              <p className="display mt-3 text-2xl text-ink sm:text-3xl">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The launch video */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-10 max-w-2xl reveal">
          <Eyebrow>Watch the launch</Eyebrow>
          <SplitHeading
            lead="The booth,"
            accent="in the open"
            className="mt-5"
          />
          <p className="mt-4 text-sm leading-relaxed text-forest-800/70">
            {chagika.video.channel} covered the launch of the first Chagika
            booth in Nairobi.
          </p>
        </div>

        <div className="reveal">
          <YouTubeEmbed id={chagika.video.id} title={chagika.video.title} />
          <p className="mt-4 text-xs text-forest-800/50">
            &ldquo;{chagika.video.title}&rdquo; — {chagika.video.channel} on
            YouTube.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="shell pb-24 sm:pb-32">
        <div className="mb-12 max-w-2xl reveal">
          <Eyebrow>How it works</Eyebrow>
          <SplitHeading
            lead="A roof of panels, and"
            accent="a place to sit"
            className="mt-5"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {chagika.features.map((feature, i) => (
            <div
              key={feature.title}
              className={`reveal rounded-card p-8 sm:p-9 ${
                i % 3 === 0
                  ? "bg-forest-800"
                  : "bg-white ring-1 ring-forest-800/5"
              }`}
            >
              <span
                className={`text-xs font-semibold tracking-[0.2em] ${
                  i % 3 === 0 ? "text-lime-accent" : "text-brand-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`mt-3.5 text-xl font-bold tracking-tight ${
                  i % 3 === 0 ? "text-white" : "text-ink"
                }`}
              >
                {feature.title}
              </h3>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  i % 3 === 0 ? "text-white/65" : "text-forest-800/65"
                }`}
              >
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <Eyebrow>The story</Eyebrow>
            <SplitHeading
              lead="Why we"
              accent="built it"
              className="mt-5 text-3xl! sm:text-4xl!"
            />
            <div className="mt-8 rounded-2xl bg-mint-100 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                Founder
              </p>
              <p className="mt-2 text-lg font-bold text-ink">
                {chagika.founder}
              </p>
              <p className="mt-1 text-sm text-forest-800/60">
                Project Lead &amp; Founder, Chagika
              </p>
            </div>
          </div>

          <div className="reveal space-y-5 text-[0.95rem] leading-relaxed text-forest-800/75">
            {chagika.story.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-lg text-ink" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Expansion */}
      <section className="shell pb-24 sm:pb-32">
        <div className="reveal rounded-card bg-forest-800 p-9 sm:p-14">
          <Eyebrow tone="light">What is next</Eyebrow>
          <blockquote className="display mt-6 max-w-3xl text-2xl leading-snug text-white sm:text-4xl">
            &ldquo;{chagika.expansion}&rdquo;
          </blockquote>
          <ArrowButton href="/contact" variant="dark" className="mt-10">
            Partner With Us
          </ArrowButton>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
