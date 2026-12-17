import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import PostForm from "@/components/admin/forms/PostForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Post } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: post, meta } = await cmsReadEnvelope<
    Post,
    { categories: Category[] }
  >(`/admin/posts/${id}`);

  return (
    <>
      <PageHeader eyebrow="News" title={post.title}>
        <ButtonLink href="/admin/posts" variant="secondary" icon="back">
          All posts
        </ButtonLink>
      </PageHeader>

      <PostForm post={post} categories={meta.categories} />

      <Card
        title="Delete this post"
        description="It disappears from the news index. This cannot be undone."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "posts", post.id)}
          label="Delete post"
          confirm={`Delete “${post.title}”? This cannot be undone.`}
        />
      </Card>
    </>
  );
}
