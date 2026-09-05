"use client";

import { useState } from "react";
import Photo from "./Photo";
import { projects } from "@/lib/content";

const filters = ["All", "Residential", "Commercial", "Industrial"] as const;

export default function ProjectGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              active === filter
                ? "bg-forest-800 text-white"
                : "bg-white text-forest-800/70 ring-1 ring-forest-800/10 hover:bg-mint-100"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <article
            key={project.title}
            className="group overflow-hidden rounded-card bg-white p-3 ring-1 ring-forest-800/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-forest-900/10"
          >
            <div className="relative">
              <Photo
                src={project.image}
                alt={project.title}
                className="aspect-4/3 rounded-[1.35rem]"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-800">
                {project.category}
              </span>
            </div>
            <div className="px-3 pb-2 pt-5">
              <h3 className="text-lg font-bold tracking-tight text-ink">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-forest-800/55">
                {project.location}
              </p>
              <p className="mt-3 inline-block rounded-full bg-mint-200 px-3 py-1 text-xs font-semibold text-brand-700">
                {project.spec}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
