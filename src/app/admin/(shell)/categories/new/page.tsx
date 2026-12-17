import type { Metadata } from "next";
import CategoryForm from "@/components/admin/forms/CategoryForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, CategoryKind } from "@/lib/admin/types";

export const metadata: Metadata = { title: "New category" };

const KINDS: CategoryKind[] = ["product", "project", "post"];

export default async function NewCategoryPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const { kind } = await searchParams;

  const { meta } = await cmsReadEnvelope<
    Category[],
    { kinds: Record<string, string> }
  >("/admin/categories");

  return (
    <>
      <PageHeader eyebrow="Categories" title="New category">
        <ButtonLink href="/admin/categories" variant="secondary" icon="back">
          All categories
        </ButtonLink>
      </PageHeader>

      <CategoryForm
        category={null}
        kinds={meta.kinds}
        defaultKind={
          KINDS.includes(kind as CategoryKind)
            ? (kind as CategoryKind)
            : "product"
        }
      />
    </>
  );
}
