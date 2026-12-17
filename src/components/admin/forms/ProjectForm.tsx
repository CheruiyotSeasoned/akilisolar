"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { CategoryOption, Project } from "@/lib/admin/types";
import ImageField from "../ImageField";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Select, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function ProjectForm({
  project,
  categories,
}: {
  project: Project | null;
  categories: CategoryOption[];
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "projects", project?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The project">
        <div className="space-y-5">
          <Field label="Title" name="title" errors={state.errors}>
            <Input
              name="title"
              defaultValue={project?.title ?? ""}
              required
              maxLength={160}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field label="Category" name="category_id" errors={state.errors}>
              <Select
                name="category_id"
                defaultValue={project?.categoryId ?? ""}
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

            <Field label="Location" name="location" errors={state.errors}>
              <Input
                name="location"
                defaultValue={project?.location ?? ""}
                maxLength={160}
                placeholder="Gikomba, Nairobi"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <FieldGrid>
            <Field
              label="Specification"
              name="spec"
              errors={state.errors}
              hint="The headline number: size, capacity or temperature."
            >
              <Input
                name="spec"
                defaultValue={project?.spec ?? ""}
                maxLength={160}
                placeholder="3 × 20ft, 2–8°C"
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
                defaultValue={project?.position ?? 0}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="What was done"
            name="body"
            errors={state.errors}
            hint="The story of the installation. Plain text."
          >
            <Textarea
              name="body"
              rows={7}
              defaultValue={project?.body ?? ""}
              maxLength={6000}
              errors={state.errors}
            />
          </Field>

          <Field
            label="Web address"
            name="slug"
            errors={state.errors}
            hint="Left blank, this follows the title."
          >
            <Input
              name="slug"
              defaultValue={project?.slug ?? ""}
              maxLength={160}
              errors={state.errors}
            />
          </Field>
        </div>
      </Card>

      <Card title="Picture">
        <ImageField
          name="image"
          folder="projects"
          defaultPath={project?.image}
          defaultUrl={project?.imageUrl}
        />
      </Card>

      <Card title="Visibility">
        <Switch
          name="is_published"
          label="Published"
          hint="Drafts never reach the site."
          defaultChecked={project?.isPublished ?? true}
        />
      </Card>

      <SaveBar
        label={project ? "Save changes" : "Create project"}
        cancelHref="/admin/projects"
      />
    </form>
  );
}
