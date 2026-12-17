import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/admin/Icon";
import {
  Card,
  EmptyState,
  PageHeader,
  StatusBadge,
} from "@/components/admin/ui";
import { cmsRead } from "@/lib/admin/api";
import type { Dashboard } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Dashboard" };

/** Where each statistic sends you. The CMS names the key; the admin owns the URL. */
const STAT_LINKS: Record<string, string> = {
  "enquiries-new": "/admin/enquiries?unread=1",
  enquiries: "/admin/enquiries",
  products: "/admin/products",
  projects: "/admin/projects",
  posts: "/admin/posts",
  solutions: "/admin/solutions",
  team: "/admin/team",
  categories: "/admin/categories",
};

const DRAFT_LINKS: Record<string, { label: string; href: string }> = {
  products: { label: "products", href: "/admin/products?state=draft" },
  projects: { label: "projects", href: "/admin/projects?state=draft" },
  posts: { label: "news posts", href: "/admin/posts?state=draft" },
  solutions: { label: "solutions", href: "/admin/solutions" },
};

export default async function DashboardPage() {
  const dashboard = await cmsRead<Dashboard>("/admin/dashboard");
  const busiest = Math.max(1, ...dashboard.trend.map((day) => day.count));
  const drafts = Object.entries(dashboard.drafts).filter(([, n]) => n > 0);

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="What has come in, and what is still waiting to go live."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboard.stats.map((stat) => (
          <Link
            key={stat.key}
            href={STAT_LINKS[stat.key] ?? "/admin"}
            className={`group rounded-card border p-5 transition-colors ${
              stat.accent
                ? "border-transparent bg-forest-900 hover:bg-forest-800"
                : "border-forest-900/8 bg-white hover:border-forest-900/20"
            }`}
          >
            <p
              className={`text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${
                stat.accent ? "text-lime-accent" : "text-forest-900/45"
              }`}
            >
              {stat.label}
            </p>
            <p
              className={`display mt-2.5 text-4xl ${
                stat.accent ? "text-white" : "text-ink"
              }`}
            >
              {stat.value}
            </p>
            <p
              className={`mt-1 text-xs ${
                stat.accent ? "text-white/50" : "text-forest-900/45"
              }`}
            >
              {stat.hint}
            </p>
          </Link>
        ))}
      </div>

      {drafts.length > 0 ? (
        <Card
          title="Waiting to go live"
          description="Saved but not published, so the site is not showing them."
        >
          <ul className="flex flex-wrap gap-2.5">
            {drafts.map(([key, count]) => (
              <li key={key}>
                <Link
                  href={DRAFT_LINKS[key]?.href ?? "/admin"}
                  className="inline-flex items-center gap-2 rounded-full bg-mint-100 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-mint-200"
                >
                  {count} {DRAFT_LINKS[key]?.label ?? key}
                  <Icon name="external" className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <Card
        title="Enquiries, last 14 days"
        description="Everything the contact form and the survey dialog sent through."
      >
        <div className="flex h-36 items-end gap-1.5">
          {dashboard.trend.map((day) => (
            <div
              key={day.date}
              className="group relative flex flex-1 flex-col justify-end"
            >
              <span className="mb-1.5 text-center text-[0.625rem] font-semibold text-forest-900/35">
                {day.count || ""}
              </span>
              <span
                className="rounded-t-md bg-brand-500/85 transition-colors group-hover:bg-brand-600"
                style={{
                  height: `${Math.max(day.count ? 6 : 2, (day.count / busiest) * 100)}%`,
                }}
              />
              <span className="sr-only">
                {day.date}: {day.count}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[0.6875rem] font-medium text-forest-900/40">
          <span>{dashboard.trend[0]?.date}</span>
          <span>{dashboard.trend.at(-1)?.date}</span>
        </div>
      </Card>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-base font-semibold text-ink">Latest enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            See all
          </Link>
        </div>

        {dashboard.recent.length === 0 ? (
          <EmptyState
            icon="inbox"
            title="Nothing has come in yet"
            description="Enquiries from the website's contact form and survey dialog land here."
          />
        ) : (
          <ul className="divide-y divide-forest-900/6 overflow-hidden rounded-card border border-forest-900/8 bg-white">
            {dashboard.recent.map((enquiry) => (
              <li key={enquiry.id}>
                <Link
                  href={`/admin/enquiries/${enquiry.id}`}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-mint-50/70"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      {!enquiry.isRead ? (
                        <span
                          aria-label="Unread"
                          className="size-2 shrink-0 rounded-full bg-lime-accent"
                        />
                      ) : null}
                      <span className="truncate text-sm font-semibold text-ink">
                        {enquiry.name}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-forest-900/50">
                      {enquiry.service ?? enquiry.message ?? "No details given"}
                    </span>
                  </span>
                  <StatusBadge
                    status={enquiry.status}
                    label={enquiry.statusLabel}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
