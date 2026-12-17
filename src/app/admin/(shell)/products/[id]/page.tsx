import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import ProductForm from "@/components/admin/forms/ProductForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Product } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: product, meta } = await cmsReadEnvelope<
    Product,
    { categories: Category[] }
  >(`/admin/products/${id}`);

  return (
    <>
      <PageHeader eyebrow="Products" title={product.name}>
        <ButtonLink href="/admin/products" variant="secondary" icon="back">
          All products
        </ButtonLink>
      </PageHeader>

      <ProductForm product={product} categories={meta.categories} />

      <Card
        title="Delete this product"
        description="It disappears from the shop at once. This cannot be undone."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "products", product.id)}
          label="Delete product"
          confirm={`Delete “${product.name}”? This cannot be undone.`}
        />
      </Card>
    </>
  );
}
