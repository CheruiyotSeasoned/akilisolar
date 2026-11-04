import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { news } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/news",
  title: "Solar Pulse — Solar Energy News",
  description: news.intro,
});

export default function NewsPage() {
  const [lead, ...rest] = news.posts;

  return (
    <>
      <PageHero
        eyebrow={news.eyebrow}
        title="Solar"
        accent="Pulse"
        intro={news.intro}
        image="/images/panels-on-grass.jpg"
      />

      <section className="shell py-24 sm:py-32">
        <article className="reveal grid gap-8 rounded-card bg-forest-800 p-9 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-lime-accent px-2.5 py-1 font-semibold text-forest-900">
                {lead.category}
              </span>
              <span className="text-white/45">{lead.date}</span>
            </div>
            <h2 className="display mt-5 text-4xl text-white sm:text-5xl">
              {lead.title}
            </h2>
          </div>
          <div>
            <Photo
              src={lead.image}
              alt={lead.title}
              className="aspect-16/10 rounded-[1.35rem]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <p className="mt-6 text-base leading-relaxed text-white/70">
              {lead.excerpt}
            </p>
          </div>
        </article>

        <div className="mt-12 max-w-xl reveal">
          <Eyebrow>Engineering Pulse</Eyebrow>
          <SplitHeading lead="More" accent="updates" className="mt-4 text-3xl! sm:text-4xl!" />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.title}
              className="reveal flex flex-col overflow-hidden rounded-card bg-white p-3 ring-1 ring-forest-800/5 transition-shadow hover:shadow-lg hover:shadow-forest-900/8"
            >
              <Photo
                src={post.image}
                alt={post.title}
                className="aspect-16/10 rounded-[1.35rem]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="mt-5 flex items-center gap-2 px-3 text-xs">
                <span className="rounded-full bg-mint-200 px-2.5 py-1 font-semibold text-brand-700">
                  {post.category}
                </span>
                <span className="text-forest-800/45">{post.date}</span>
              </div>
              <h3 className="mt-4 px-3 text-xl font-bold tracking-tight text-ink">
                {post.title}
              </h3>
              <p className="mt-3 px-3 pb-3 text-sm leading-relaxed text-forest-800/65">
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
