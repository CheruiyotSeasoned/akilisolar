import type { ReactNode } from "react";
import Icon from "./Icon";

/**
 * The filter row above a list. A plain GET form, so the current filters live
 * in the URL and survive a reload, a bookmark or a share.
 */
export default function Filters({
  action,
  q,
  placeholder = "Search…",
  children,
}: {
  action: string;
  q?: string;
  placeholder?: string;
  children?: ReactNode;
}) {
  return (
    <form
      action={action}
      className="flex flex-wrap items-center gap-2.5 rounded-card border border-forest-900/8 bg-white p-3"
    >
      <div className="relative min-w-0 flex-1 basis-56">
        <Icon
          name="search"
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-forest-900/35"
        />
        <input
          type="search"
          name="q"
          defaultValue={q ?? ""}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full rounded-xl border border-forest-900/10 bg-mint-50/50 py-2.5 pl-10 pr-3.5 text-sm text-ink placeholder:text-forest-900/35 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {children}

      <button
        type="submit"
        className="rounded-xl bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
      >
        Filter
      </button>
    </form>
  );
}

/** A select sized for the filter row rather than a form. */
export function FilterSelect({
  name,
  label,
  value,
  options,
}: {
  name: string;
  label: string;
  value?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      name={name}
      defaultValue={value ?? ""}
      aria-label={label}
      className="rounded-xl border border-forest-900/10 bg-mint-50/50 px-3.5 py-2.5 text-sm text-ink focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
    >
      <option value="">{label}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
