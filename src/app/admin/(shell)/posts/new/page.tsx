import type { Metadata } from "next";
import PostForm from "@/components/admin/forms/PostForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Pagination, Post } from "@/lib/admin/types";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  const { meta } = await cmsReadEnvelope<
    Post[],
    { pagination: Pagination; categories: Category[] }
  >("/admin/posts");

  return (
    <>
      <PageHeader eyebrow="News" title="New post">
        <ButtonLink href="/admin/posts" variant="secondary" icon="back">
          All posts
        </ButtonLink>
      </PageHeader>

      <PostForm post={null} categories={meta.categories} />
    </>
  );
}
