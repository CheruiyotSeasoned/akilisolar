"use client";

import { useEffect } from "react";
import { buttonStyles } from "@/components/admin/ui";

/**
 * Shown when a screen cannot load — almost always because the CMS is down or
 * CMS_URL points somewhere wrong.
 */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-card border border-red-200 bg-white p-8">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-red-600">
        Something went wrong
      </p>
      <h1 className="display mt-2 text-2xl text-ink">
        This screen could not load.
      </h1>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-forest-900/65">
        {error.message || "The CMS did not answer."} Check that the Laravel API
        is running and that <code className="font-mono text-xs">CMS_URL</code>{" "}
        points at it.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className={buttonStyles.primary}>
          Try again
        </button>
        <a href="/admin" className={buttonStyles.secondary}>
          Back to the dashboard
        </a>
      </div>
    </div>
  );
}
