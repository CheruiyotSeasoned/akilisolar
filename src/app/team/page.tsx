import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections";
import { Eyebrow, SplitHeading } from "@/components/ui";
import { company, team } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/team",
  title: "Our Team of Solar Engineers",
  description: "The engineers, technicians and sales team behind Chagika's solar installations.",
});

const departments = [
  "Executive Leadership",
  "Sales",
  "Technical Operations",
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The Team"
        title="The engineers behind"
        accent="the energy."
        intro={company.description}
        image="/images/panels-field-clouds.jpg"
        cta={{ label: "Join Us", href: "/career" }}
      />

      <section className="shell py-24 sm:py-32">
        {departments.map((dept, deptIndex) => {
          const members = team.filter((m) => m.dept === dept);
          if (members.length === 0) return null;

          return (
            <div key={dept} className={deptIndex > 0 ? "mt-20" : ""}>
              <div className="max-w-xl reveal">
                <Eyebrow>{dept}</Eyebrow>
                <SplitHeading
                  lead={dept.split(" ")[0]}
                  accent={dept.split(" ").slice(1).join(" ")}
                  className="mt-4 text-3xl! sm:text-4xl!"
                />
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member, i) => (
                  <article
                    key={member.name}
                    className={`reveal flex flex-col rounded-card p-8 ${
                      i === 0 && deptIndex === 0
                        ? "bg-forest-800"
                        : "bg-white ring-1 ring-forest-800/5"
                    }`}
                  >
                    <span
                      className={`grid size-14 place-items-center rounded-full text-lg font-bold ${
                        i === 0 && deptIndex === 0
                          ? "bg-lime-accent text-forest-900"
                          : "bg-mint-200 text-brand-700"
                      }`}
                      aria-hidden
                    >
                      {initials(member.name)}
                    </span>
                    <h3
                      className={`mt-6 text-xl font-bold tracking-tight ${
                        i === 0 && deptIndex === 0 ? "text-white" : "text-ink"
                      }`}
                    >
                      {member.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        i === 0 && deptIndex === 0
                          ? "text-lime-accent"
                          : "text-brand-500"
                      }`}
                    >
                      {member.role}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        i === 0 && deptIndex === 0
                          ? "text-white/65"
                          : "text-forest-800/65"
                      }`}
                    >
                      {member.bio}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <CtaBand
        title="Want to build with us?"
        body="We are always looking for engineers, technicians and sales people who want to put clean energy on more roofs."
      />
    </>
  );
}
