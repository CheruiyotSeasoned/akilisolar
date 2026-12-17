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
import type { Category, Pagination, Product } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Products" };

type Search = {
  q?: string;
  category?: string;
  state?: string;
  page?: string;
  error?: string;
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const key of ["q", "category", "state", "page"] as const) {
    if (params[key]) {
      query.set(key, params[key]);
    }
  }

  const { data: products, meta } = await cmsReadEnvelope<
    Product[],
    { pagination: Pagination; categories: Category[] }
  >(`/admin/products?${query.toString()}`);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Products"
        description="Everything in the shop, including the cold rooms, Itel power ranges and appliances."
      >
        <ButtonLink href="/admin/products/new" icon="plus">
          New product
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      <Filters action="/admin/products" q={params.q} placeholder="Search products…">
        <FilterSelect
          name="category"
          label="Any category"
          value={params.category}
          options={meta.categories.map((category) => ({
            value: String(category.id),
            label: category.name,
          }))}
        />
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

      {products.length === 0 ? (
        <EmptyState
          title="No products match"
          description="Change the filters, or add the first one."
          action={<ButtonLink href="/admin/products/new">New product</ButtonLink>}
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th className="w-16" />
                <Th>Product</Th>
                <Th>Category</Th>
                <Th>Price</Th>
                <Th>State</Th>
              </>
            }
          >
            {products.map((product) => (
              <tr key={product.id} className="transition-colors hover:bg-mint-50/60">
                <Td>
                  <Thumb src={product.imageUrl} />
                </Td>
                <Td>
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {product.name}
                  </Link>
                  {product.variant ? (
                    <span className="mt-0.5 block text-xs text-forest-900/50">
                      {product.variant}
                    </span>
                  ) : null}
                  {product.isFeatured ? (
                    <span className="mt-1 inline-block rounded-full bg-lime-accent/25 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide text-forest-800">
                      Featured
                    </span>
                  ) : null}
                </Td>
                <Td className="text-forest-900/65">
                  {product.category ?? "—"}
                </Td>
                <Td className="text-forest-900/65">{product.price ?? "—"}</Td>
                <Td>
                  <StateBadge published={product.isPublished} />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager
            pagination={meta.pagination}
            basePath="/admin/products"
            query={{
              q: params.q,
              category: params.category,
              state: params.state,
            }}
          />
        </>
      )}
    </>
  );
}
