import Link from "next/link";
import type { Metadata } from "next";
import Filters, { FilterSelect } from "@/components/admin/Filters";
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
import type { Category, Pagination, Post } from "@/lib/admin/types";

export const metadata: Metadata = { title: "News" };

type Search = { q?: string; state?: string; page?: string; error?: string };

/** The date as the admin shows it — the CMS sends it ready for a form field. */
function readableDate(value: string | null) {
  if (!value) {
    return null;
  }

  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const key of ["q", "state", "page"] as const) {
    if (params[key]) {
      query.set(key, params[key]);
    }
  }

  const { data: posts, meta } = await cmsReadEnvelope<
    Post[],
    { pagination: Pagination; categories: Category[] }
  >(`/admin/posts?${query.toString()}`);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="News"
        description="Announcements and write-ups, newest first."
      >
        <ButtonLink href="/admin/posts/new" icon="plus">
          New post
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      <Filters action="/admin/posts" q={params.q} placeholder="Search headlines…">
        <FilterSelect
          name="state"
          label="Any state"
          value={params.state}
          options={[
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
          ]}
        />
      </Filters>

      {posts.length === 0 ? (
        <EmptyState
          icon="news"
          title="No posts match"
          description="Change the filters, or write the first one."
          action={<ButtonLink href="/admin/posts/new">New post</ButtonLink>}
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th className="w-16" />
                <Th>Headline</Th>
                <Th>Published</Th>
                <Th>State</Th>
              </>
            }
          >
            {posts.map((post) => (
              <tr key={post.id} className="transition-colors hover:bg-mint-50/60">
                <Td>
                  <Thumb src={post.imageUrl} />
                </Td>
                <Td>
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {post.title}
                  </Link>
                  <span className="mt-0.5 block text-xs text-forest-900/50">
                    {post.label ?? post.category ?? "No label"}
                  </span>
                </Td>
                <Td className="text-forest-900/65">
                  {readableDate(post.publishedAt) ?? "—"}
                </Td>
                <Td>
                  <StateBadge published={post.isPublished} />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager
            pagination={meta.pagination}
            basePath="/admin/posts"
            query={{ q: params.q, state: params.state }}
          />
        </>
      )}
    </>
  );
}
