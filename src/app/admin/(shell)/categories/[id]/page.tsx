import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import CategoryForm from "@/components/admin/forms/CategoryForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit category" };

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: category, meta } = await cmsReadEnvelope<
    Category,
    { kinds: Record<string, string> }
  >(`/admin/categories/${id}`);

  return (
    <>
      <PageHeader eyebrow="Categories" title={category.name}>
        <ButtonLink href="/admin/categories" variant="secondary" icon="back">
          All categories
        </ButtonLink>
      </PageHeader>

      <CategoryForm category={category} kinds={meta.kinds} />

      <Card
        title="Delete this category"
        description="Nothing it grouped is deleted — those records simply become uncategorised."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "categories", category.id)}
          label="Delete category"
          confirm={`Delete “${category.name}”? Anything using it becomes uncategorised.`}
        />
      </Card>
    </>
  );
}
