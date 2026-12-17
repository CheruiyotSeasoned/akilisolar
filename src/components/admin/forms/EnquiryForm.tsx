"use client";

import { useActionState } from "react";
import { updateEnquiry } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { Enquiry } from "@/lib/admin/types";
import SaveBar from "../SaveBar";
import { Field, Select, Textarea } from "../fields";
import FormAlerts from "./FormAlerts";

export default function EnquiryForm({
  enquiry,
  statuses,
}: {
  enquiry: Enquiry;
  statuses: Record<string, string>;
}) {
  const [state, action] = useActionState(
    updateEnquiry.bind(null, enquiry.id),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-5">
      <FormAlerts state={state} />

      <Field
        label="Stage"
        name="status"
        errors={state.errors}
        hint="Where this sits in the pipeline."
      >
        <Select
          name="status"
          defaultValue={enquiry.status}
          errors={state.errors}
        >
          {Object.entries(statuses).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Internal notes"
        name="notes"
        errors={state.errors}
        hint="Only the team sees these. The visitor never does."
      >
        <Textarea
          name="notes"
          rows={6}
          defaultValue={enquiry.notes ?? ""}
          maxLength={5000}
          placeholder="Quote sent 16 Dec for a 3-door cold room."
          errors={state.errors}
        />
      </Field>

      <SaveBar label="Update enquiry" cancelHref="/admin/enquiries" />
    </form>
  );
}
