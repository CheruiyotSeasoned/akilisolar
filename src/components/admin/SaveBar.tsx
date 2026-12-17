"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import { buttonStyles } from "./ui";

/**
 * The bar at the foot of every editor. It knows whether its own form is in
 * flight, so the button disables itself without any state of ours.
 */
export default function SaveBar({
  label = "Save changes",
  cancelHref,
}: {
  label?: string;
  cancelHref: string;
}) {
  const { pending } = useFormStatus();

  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-forest-900/8 pt-6">
      <button type="submit" disabled={pending} className={buttonStyles.primary}>
        {pending ? "Saving…" : label}
      </button>
      <Link href={cancelHref} className={buttonStyles.quiet}>
        Cancel
      </Link>
    </div>
  );
}
