"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { AdminUser } from "@/lib/admin/types";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Select } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function UserForm({
  account,
  roles,
}: {
  account: AdminUser | null;
  roles: Record<string, string>;
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "users", account?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="Who they are">
        <div className="space-y-5">
          <FieldGrid>
            <Field label="Name" name="name" errors={state.errors}>
              <Input
                name="name"
                defaultValue={account?.name ?? ""}
                required
                maxLength={160}
                autoComplete="off"
                errors={state.errors}
              />
            </Field>

            <Field label="Email address" name="email" errors={state.errors}>
              <Input
                name="email"
                type="email"
                defaultValue={account?.email ?? ""}
                required
                maxLength={190}
                autoComplete="off"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Role"
            name="role"
            errors={state.errors}
            hint="Editors manage content. Administrators also manage settings and accounts."
          >
            <Select
              name="role"
              defaultValue={account?.role ?? "editor"}
              errors={state.errors}
            >
              {Object.entries(roles).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Card>

      <Card
        title="Password"
        description={
          account
            ? "Leave both blank to keep the current password."
            : "At least ten characters."
        }
      >
        <FieldGrid>
          <Field label="Password" name="password" errors={state.errors}>
            <Input
              name="password"
              type="password"
              autoComplete="new-password"
              required={!account}
              errors={state.errors}
            />
          </Field>

          <Field
            label="Repeat password"
            name="password_confirmation"
            errors={state.errors}
          >
            <Input
              name="password_confirmation"
              type="password"
              autoComplete="new-password"
              required={!account}
              errors={state.errors}
            />
          </Field>
        </FieldGrid>
      </Card>

      <SaveBar
        label={account ? "Save changes" : "Create account"}
        cancelHref="/admin/users"
      />
    </form>
  );
}
