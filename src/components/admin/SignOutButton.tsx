"use client";

import { useFormStatus } from "react-dom";
import { signOut } from "@/lib/admin/actions";
import Icon from "./Icon";

function Button() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-white/55 transition-colors hover:bg-white/6 hover:text-white/90 disabled:opacity-50"
    >
      <Icon name="logout" className="size-5 shrink-0 text-white/40" />
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}

export default function SignOutButton() {
  return (
    <form action={signOut}>
      <Button />
    </form>
  );
}
