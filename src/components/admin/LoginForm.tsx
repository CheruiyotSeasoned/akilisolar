"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { signIn } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import { Field, Input } from "./fields";

function Submit() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-brand-500 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-55"
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export default function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(signIn, emptyForm);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next} />

      <Field label="Email address" name="email" errors={state.errors}>
        <Input
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
          errors={state.errors}
        />
      </Field>

      <Field label="Password" name="password" errors={state.errors}>
        <Input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          errors={state.errors}
        />
      </Field>

      {state.status === "error" && !state.errors ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.message}
        </p>
      ) : null}

      <Submit />
    </form>
  );
}
