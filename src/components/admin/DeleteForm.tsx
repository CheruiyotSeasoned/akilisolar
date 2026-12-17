"use client";

import { useFormStatus } from "react-dom";
import Icon from "./Icon";
import { buttonStyles } from "./ui";

function Button({ confirm, label }: { confirm: string; label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonStyles.danger}
      onClick={(event) => {
        if (!window.confirm(confirm)) {
          event.preventDefault();
        }
      }}
    >
      <Icon name="trash" className="size-4" />
      {pending ? "Deleting…" : label}
    </button>
  );
}

/**
 * A delete control that asks first. It is its own form, never nested inside
 * the editor's — a form inside a form is invalid HTML and browsers drop it.
 */
export default function DeleteForm({
  action,
  label = "Delete",
  confirm,
}: {
  action: () => Promise<void>;
  label?: string;
  confirm: string;
}) {
  return (
    <form action={action}>
      <Button confirm={confirm} label={label} />
    </form>
  );
}
