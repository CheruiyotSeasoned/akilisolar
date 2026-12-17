import Link from "next/link";
import type { Metadata } from "next";
import {
  Alert,
  ButtonLink,
  EmptyState,
  PageHeader,
  Pager,
  StateBadge,
  Table,
  Td,
  Th,
  Thumb,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Pagination, Solution } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Solutions" };

export default async function SolutionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; error?: string }>;
}) {
  const params = await searchParams;

  const { data: solutions, meta } = await cmsReadEnvelope<
    Solution[],
    { pagination: Pagination }
  >(`/admin/solutions?page=${params.page ?? 1}`);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Solutions"
        description="The cards that introduce what Chagika does, and where each one points."
      >
        <ButtonLink href="/admin/solutions/new" icon="plus">
          New solution
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      {solutions.length === 0 ? (
        <EmptyState
          icon="layers"
          title="No solutions yet"
          action={<ButtonLink href="/admin/solutions/new">New solution</ButtonLink>}
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th className="w-16" />
                <Th>Solution</Th>
                <Th>Links to</Th>
                <Th>State</Th>
              </>
            }
          >
            {solutions.map((solution) => (
              <tr
                key={solution.id}
                className="transition-colors hover:bg-mint-50/60"
              >
                <Td>
                  <Thumb src={solution.imageUrl} />
                </Td>
                <Td>
                  <Link
                    href={`/admin/solutions/${solution.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {solution.title}
                  </Link>
                  {solution.blurb ? (
                    <span className="mt-0.5 block max-w-md truncate text-xs text-forest-900/50">
                      {solution.blurb}
                    </span>
                  ) : null}
                </Td>
                <Td>
                  {solution.href ? (
                    <code className="rounded bg-mint-50 px-1.5 py-0.5 font-mono text-xs text-brand-700">
                      {solution.href}
                    </code>
                  ) : (
                    <span className="text-forest-900/40">—</span>
                  )}
                </Td>
                <Td>
                  <StateBadge published={solution.isPublished} />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager pagination={meta.pagination} basePath="/admin/solutions" />
        </>
      )}
    </>
  );
}
