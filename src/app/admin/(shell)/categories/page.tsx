import Link from "next/link";
import type { Metadata } from "next";
import {
  Alert,
  ButtonLink,
  EmptyState,
  PageHeader,
  StateBadge,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  const { data: categories, meta } = await cmsReadEnvelope<
    Category[],
    { kinds: Record<string, string> }
  >("/admin/categories");

  const groups = Object.entries(meta.kinds).map(([kind, label]) => ({
    kind,
    label,
    items: categories.filter((category) => category.kind === kind),
  }));

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Categories"
        description="How the shop, the portfolio and the news index group what they show."
      >
        <ButtonLink href="/admin/categories/new" icon="plus">
          New category
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      {categories.length === 0 ? (
        <EmptyState
          icon="tag"
          title="No categories yet"
          action={
            <ButtonLink href="/admin/categories/new">New category</ButtonLink>
          }
        />
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <section
              key={group.kind}
              className="overflow-hidden rounded-card border border-forest-900/8 bg-white"
            >
              <div className="flex items-center justify-between gap-4 border-b border-forest-900/8 bg-mint-50/70 px-5 py-3.5">
                <h2 className="text-sm font-semibold text-ink">{group.label}</h2>
                <Link
                  href={`/admin/categories/new?kind=${group.kind}`}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  Add one
                </Link>
              </div>

              {group.items.length === 0 ? (
                <p className="px-5 py-6 text-sm text-forest-900/45">
                  Nothing in this group yet.
                </p>
              ) : (
                <ul className="divide-y divide-forest-900/6">
                  {group.items.map((category) => (
                    <li
                      key={category.id}
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5 transition-colors hover:bg-mint-50/50"
                    >
                      <Link
                        href={`/admin/categories/${category.id}`}
                        className="min-w-0 flex-1 text-sm font-semibold text-ink hover:text-brand-600"
                      >
                        {category.name}
                        <code className="ml-2 font-mono text-xs font-normal text-forest-900/40">
                          /{category.slug}
                        </code>
                      </Link>
                      <span className="text-xs text-forest-900/50">
                        {category.useCount ?? 0} in use
                      </span>
                      <StateBadge published={category.isPublished} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
    </>
  );
}
