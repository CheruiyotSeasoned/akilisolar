"use client";

import { useActionState } from "react";
import { changePassword, saveProfile } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { AdminUser } from "@/lib/admin/types";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export function ProfileDetailsForm({ account }: { account: AdminUser }) {
  const [state, action] = useActionState(saveProfile, emptyForm);

  return (
    <form action={action}>
      <Card title="Your details">
        <div className="space-y-5">
          <FormAlerts state={state} />

          <FieldGrid>
            <Field label="Name" name="name" errors={state.errors}>
              <Input
                name="name"
                defaultValue={account.name}
                required
                maxLength={160}
                errors={state.errors}
              />
            </Field>

            <Field label="Email address" name="email" errors={state.errors}>
              <Input
                name="email"
                type="email"
                defaultValue={account.email}
                required
                maxLength={190}
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <SaveBar label="Save details" cancelHref="/admin" />
        </div>
      </Card>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action] = useActionState(changePassword, emptyForm);

  return (
    <form action={action}>
      <Card
        title="Change your password"
        description="At least ten characters. You will stay signed in."
      >
        <div className="space-y-5">
          <FormAlerts state={state} />

          <Field
            label="Current password"
            name="current_password"
            errors={state.errors}
          >
            <Input
              name="current_password"
              type="password"
              autoComplete="current-password"
              required
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field label="New password" name="password" errors={state.errors}>
              <Input
                name="password"
                type="password"
                autoComplete="new-password"
                required
                errors={state.errors}
              />
            </Field>

            <Field
              label="Repeat new password"
              name="password_confirmation"
              errors={state.errors}
            >
              <Input
                name="password_confirmation"
                type="password"
                autoComplete="new-password"
                required
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <SaveBar label="Change password" cancelHref="/admin" />
        </div>
      </Card>
    </form>
  );
}
