"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { Category, CategoryKind } from "@/lib/admin/types";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Select, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function CategoryForm({
  category,
  kinds,
  defaultKind = "product",
}: {
  category: Category | null;
  kinds: Record<string, string>;
  defaultKind?: CategoryKind;
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "categories", category?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The category">
        <div className="space-y-5">
          <FieldGrid>
            <Field
              label="Used for"
              name="kind"
              errors={state.errors}
              hint="Which part of the site this groups."
            >
              <Select
                name="kind"
                defaultValue={category?.kind ?? defaultKind}
                errors={state.errors}
              >
                {Object.entries(kinds).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Name" name="name" errors={state.errors}>
              <Input
                name="name"
                defaultValue={category?.name ?? ""}
                required
                maxLength={160}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Description"
            name="body"
            errors={state.errors}
            hint="Optional. Some listings show it above the grid."
          >
            <Textarea
              name="body"
              rows={3}
              defaultValue={category?.body ?? ""}
              maxLength={2000}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field
              label="Web address"
              name="slug"
              errors={state.errors}
              hint="Unique within its kind, not across all of them."
            >
              <Input
                name="slug"
                defaultValue={category?.slug ?? ""}
                maxLength={160}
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
                defaultValue={category?.position ?? 0}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Switch
            name="is_published"
            label="Published"
            hint="Unpublished categories stay out of the site's filters."
            defaultChecked={category?.isPublished ?? true}
          />
        </div>
      </Card>

      <SaveBar
        label={category ? "Save changes" : "Create category"}
        cancelHref="/admin/categories"
      />
    </form>
  );
}
