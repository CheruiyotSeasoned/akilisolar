"use client";

import type { FormState } from "@/lib/admin/form-state";
import { Alert } from "../ui";

/**
 * What a form says after it submits: the CMS's own message on success, and on
 * failure either the stray errors or a note that the fields themselves are
 * marked up.
 */
export default function FormAlerts({ state }: { state: FormState }) {
  if (state.status === "saved") {
    return <Alert tone="success">{state.message ?? "Saved."}</Alert>;
  }

  if (state.status !== "error") {
    return null;
  }

  const stray = Object.entries(state.errors ?? {}).filter(([key]) =>
    ["user", "role"].includes(key),
  );

  return (
    <Alert tone="error">
      {stray.length > 0 ? (
        stray.map(([key, messages]) => <p key={key}>{messages[0]}</p>)
      ) : state.errors ? (
        <p>Some of these need another look.</p>
      ) : (
        <p>{state.message ?? "That could not be saved."}</p>
      )}
    </Alert>
  );
}
