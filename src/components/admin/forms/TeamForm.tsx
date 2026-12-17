"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { TeamMember } from "@/lib/admin/types";
import ImageField from "../ImageField";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function TeamForm({
  member,
  departments,
}: {
  member: TeamMember | null;
  departments: string[];
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "team", member?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The person">
        <div className="space-y-5">
          <FieldGrid>
            <Field label="Name" name="name" errors={state.errors}>
              <Input
                name="name"
                defaultValue={member?.name ?? ""}
                required
                maxLength={160}
                errors={state.errors}
              />
            </Field>

            <Field label="Role" name="role" errors={state.errors}>
              <Input
                name="role"
                defaultValue={member?.role ?? ""}
                maxLength={160}
                placeholder="Cold chain lead"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <FieldGrid>
            <Field
              label="Department"
              name="dept"
              errors={state.errors}
              hint="Groups people on the team page."
            >
              <Input
                name="dept"
                defaultValue={member?.dept ?? ""}
                maxLength={160}
                list="departments"
                errors={state.errors}
              />
              <datalist id="departments">
                {departments.map((dept) => (
                  <option key={dept} value={dept} />
                ))}
              </datalist>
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
                defaultValue={member?.position ?? 0}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field label="Biography" name="bio" errors={state.errors}>
            <Textarea
              name="bio"
              rows={5}
              defaultValue={member?.bio ?? ""}
              maxLength={2000}
              errors={state.errors}
            />
          </Field>

          <Field
            label="Web address"
            name="slug"
            errors={state.errors}
            hint="Left blank, this follows the name."
          >
            <Input
              name="slug"
              defaultValue={member?.slug ?? ""}
              maxLength={160}
              errors={state.errors}
            />
          </Field>
        </div>
      </Card>

      <Card title="Photograph">
        <ImageField
          name="photo"
          label="Photograph"
          folder="team"
          defaultPath={member?.photo}
          defaultUrl={member?.photoUrl}
        />
      </Card>

      <Card title="Visibility">
        <Switch
          name="is_published"
          label="Published"
          hint="Hidden people stay off the team page."
          defaultChecked={member?.isPublished ?? true}
        />
      </Card>

      <SaveBar
        label={member ? "Save changes" : "Add to the team"}
        cancelHref="/admin/team"
      />
    </form>
  );
}
