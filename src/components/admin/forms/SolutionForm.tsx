"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { Solution } from "@/lib/admin/types";
import ImageField from "../ImageField";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function SolutionForm({
  solution,
}: {
  solution: Solution | null;
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "solutions", solution?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The solution">
        <div className="space-y-5">
          <Field label="Title" name="title" errors={state.errors}>
            <Input
              name="title"
              defaultValue={solution?.title ?? ""}
              required
              maxLength={160}
              errors={state.errors}
            />
          </Field>

          <Field
            label="Blurb"
            name="blurb"
            errors={state.errors}
            hint="One or two lines, shown on the card."
          >
            <Textarea
              name="blurb"
              rows={3}
              defaultValue={solution?.blurb ?? ""}
              maxLength={400}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field
              label="Links to"
              name="href"
              errors={state.errors}
              hint="A page on the site, such as /cold-rooms."
            >
              <Input
                name="href"
                defaultValue={solution?.href ?? ""}
                maxLength={255}
                placeholder="/cold-rooms"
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
                defaultValue={solution?.position ?? 0}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Web address"
            name="slug"
            errors={state.errors}
            hint="Left blank, this follows the title."
          >
            <Input
              name="slug"
              defaultValue={solution?.slug ?? ""}
              maxLength={160}
              errors={state.errors}
            />
          </Field>
        </div>
      </Card>

      <Card title="Picture">
        <ImageField
          name="image"
          folder="solutions"
          defaultPath={solution?.image}
          defaultUrl={solution?.imageUrl}
        />
      </Card>

      <Card title="Visibility">
        <Switch
          name="is_published"
          label="Published"
          hint="Drafts never reach the site."
          defaultChecked={solution?.isPublished ?? true}
        />
      </Card>

      <SaveBar
        label={solution ? "Save changes" : "Create solution"}
        cancelHref="/admin/solutions"
      />
    </form>
  );
}
