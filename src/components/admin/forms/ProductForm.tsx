"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { CategoryOption, Product } from "@/lib/admin/types";
import ImageField from "../ImageField";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Select, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function ProductForm({
  product,
  categories,
}: {
  product: Product | null;
  categories: CategoryOption[];
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "products", product?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The product">
        <div className="space-y-5">
          <Field
            label="Name"
            name="name"
            errors={state.errors}
            hint="How it is listed in the shop."
          >
            <Input
              name="name"
              defaultValue={product?.name ?? ""}
              required
              maxLength={160}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field label="Category" name="category_id" errors={state.errors}>
              <Select
                name="category_id"
                defaultValue={product?.categoryId ?? ""}
                errors={state.errors}
              >
                <option value="">Uncategorised</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              label="Variant"
              name="variant"
              errors={state.errors}
              hint="Capacity, size or model, if it has one."
            >
              <Input
                name="variant"
                defaultValue={product?.variant ?? ""}
                maxLength={160}
                placeholder="5kWh / 51.2V"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Description"
            name="description"
            errors={state.errors}
            hint="A couple of sentences. Plain text."
          >
            <Textarea
              name="description"
              defaultValue={product?.description ?? ""}
              maxLength={4000}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field
              label="Price"
              name="price"
              errors={state.errors}
              hint="Free text, so “Price on request” works."
            >
              <Input
                name="price"
                defaultValue={product?.price ?? ""}
                maxLength={80}
                placeholder="Price on request"
                errors={state.errors}
              />
            </Field>

            <Field
              label="Position"
              name="position"
              errors={state.errors}
              hint="Lower numbers come first."
            >
              <Input
                name="position"
                type="number"
                min={0}
                max={9999}
                defaultValue={product?.position ?? 0}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Web address"
            name="slug"
            errors={state.errors}
            hint="Left blank, this follows the name."
          >
            <Input
              name="slug"
              defaultValue={product?.slug ?? ""}
              maxLength={160}
              errors={state.errors}
            />
          </Field>
        </div>
      </Card>

      <Card title="Picture">
        <ImageField
          name="image"
          folder="products"
          defaultPath={product?.image}
          defaultUrl={product?.imageUrl}
        />
      </Card>

      <Card title="Visibility">
        <div className="grid gap-3 sm:grid-cols-2">
          <Switch
            name="is_published"
            label="Published"
            hint="Drafts never reach the site."
            defaultChecked={product?.isPublished ?? true}
          />
          <Switch
            name="is_featured"
            label="Featured"
            hint="Shown first, and on the home page."
            defaultChecked={product?.isFeatured ?? false}
          />
        </div>
      </Card>

      <SaveBar
        label={product ? "Save changes" : "Create product"}
        cancelHref="/admin/products"
      />
    </form>
  );
}
