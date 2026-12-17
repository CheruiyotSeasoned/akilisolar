import type { Metadata } from "next";
import ProductForm from "@/components/admin/forms/ProductForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Pagination, Product } from "@/lib/admin/types";

export const metadata: Metadata = { title: "New product" };

export default async function NewProductPage() {
  // The list endpoint is also where the form's category options come from.
  const { meta } = await cmsReadEnvelope<
    Product[],
    { pagination: Pagination; categories: Category[] }
  >("/admin/products");

  return (
    <>
      <PageHeader eyebrow="Products" title="New product">
        <ButtonLink href="/admin/products" variant="secondary" icon="back">
          All products
        </ButtonLink>
      </PageHeader>

      <ProductForm product={null} categories={meta.categories} />
    </>
  );
}
