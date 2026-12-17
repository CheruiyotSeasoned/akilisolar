"use client";

import { useActionState } from "react";
import { saveSettings } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { Setting } from "@/lib/admin/types";
import SaveBar from "../SaveBar";
import { Field, Input, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

/** Which control a setting gets, from the type the CMS gave it. */
function controlType(type: string) {
  return (
    {
      email: "email",
      url: "url",
      tel: "tel",
      number: "number",
    }[type] ?? "text"
  );
}

export default function SettingsForm({ settings }: { settings: Setting[] }) {
  const [state, action] = useActionState(saveSettings, emptyForm);

  const groups = settings.reduce<Record<string, Setting[]>>((all, setting) => {
    (all[setting.group] ??= []).push(setting);

    return all;
  }, {});

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      {Object.entries(groups).map(([group, rows]) => (
        <Card key={group} title={group}>
          <div className="space-y-5">
            {rows.map((setting) => {
              const name = `values.${setting.key}`;

              return (
                <Field
                  key={setting.key}
                  label={setting.label}
                  name={name}
                  errors={state.errors}
                  hint={setting.key}
                >
                  {setting.type === "text" || setting.type === "textarea" ? (
                    <Textarea
                      name={name}
                      rows={3}
                      defaultValue={setting.value ?? ""}
                      maxLength={2000}
                      errors={state.errors}
                    />
                  ) : (
                    <Input
                      name={name}
                      type={controlType(setting.type)}
                      defaultValue={setting.value ?? ""}
                      maxLength={2000}
                      errors={state.errors}
                    />
                  )}
                </Field>
              );
            })}
          </div>
        </Card>
      ))}

      <SaveBar label="Save settings" cancelHref="/admin" />
    </form>
  );
}
