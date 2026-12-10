import Link from "next/link";
import Photo from "./Photo";
import { SURVEY_HREF, SurveyLink } from "./SurveyTrigger";
import { company, nav } from "@/lib/content";

function Column({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-lime-accent">
        {title}
      </p>
      <ul className="space-y-2.5">
        {items.map((item, i) => {
          const cls = "text-sm text-white/65 transition-colors hover:text-white";
          return (
            <li key={`${item.href}-${i}`}>
              {item.href === SURVEY_HREF ? (
                <SurveyLink className={cls}>{item.label}</SurveyLink>
              ) : (
                <Link href={item.href} className={cls}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="overflow-hidden rounded-[2rem] bg-forest-800">
        <div className="grid lg:grid-cols-[1.6fr_1fr]">
          <div className="p-8 sm:p-12">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <Column title="Solutions" items={nav.solutions} />
              <Column title="Company" items={nav.company} />
              <Column title="More" items={nav.more} />
            </div>

            <div className="mt-12 max-w-md">
              <p className="text-lg font-semibold text-white">
                Sign up for our newsletter
              </p>
              <p className="mt-1.5 text-sm text-white/60">
                Engineering insights and market updates for East African clean
                energy.
              </p>
              <form className="mt-5 flex items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15">
                <label htmlFor="newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter"
                  type="email"
                  required
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-colors hover:bg-brand-400"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="size-4">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            </div>

            <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Location
                </p>
                <p className="mt-1.5 text-sm text-white/80">{company.address}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Phone
                </p>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="mt-1.5 block text-sm text-white/80 transition-colors hover:text-lime-accent"
                >
                  {company.phone}
                </a>
                <p className="text-xs text-white/45">{company.hours}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Email
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1.5 block text-sm text-white/80 transition-colors hover:text-lime-accent"
                >
                  {company.email}
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-64 lg:min-h-full">
            <Photo
              src="/images/roof-rails-team.jpg"
              alt="Chagika technicians fitting mounting rails on a rooftop"
              className="absolute inset-0"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>

        {/* Oversized wordmark strip, as in the reference footer */}
        <div className="overflow-hidden px-6 pb-2 pt-4 sm:px-12">
          <p
            className="display select-none text-[15vw] leading-[0.8] text-white/[0.07] lg:text-[10rem]"
            aria-hidden
          >
            CHAGIKA
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <p>{company.copyright}</p>
          <div className="flex gap-5">
            {nav.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
