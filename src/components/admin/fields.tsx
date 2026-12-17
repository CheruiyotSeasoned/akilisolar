import type { ReactNode } from "react";
import type { FieldErrors } from "@/lib/admin/api";

const CONTROL =
  "w-full rounded-2xl border border-forest-900/12 bg-white px-4 py-3 text-sm text-ink transition-colors placeholder:text-forest-900/30 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-forest-900/3";

const CONTROL_BAD =
  "w-full rounded-2xl border border-red-300 bg-red-50/40 px-4 py-3 text-sm text-ink transition-colors focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-200";

function firstError(errors: FieldErrors | undefined, name: string) {
  return errors?.[name]?.[0];
}

export function Field({
  label,
  name,
  hint,
  errors,
  children,
  className = "",
}: {
  label: string;
  name: string;
  hint?: string;
  errors?: FieldErrors;
  children: ReactNode;
  className?: string;
}) {
  const error = firstError(errors, name);

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[0.8125rem] font-semibold text-ink"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-700">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs leading-relaxed text-forest-900/45">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  name,
  errors,
  type = "text",
  ...rest
}: {
  name: string;
  errors?: FieldErrors;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      id={name}
      name={name}
      type={type}
      className={firstError(errors, name) ? CONTROL_BAD : CONTROL}
      {...rest}
    />
  );
}

export function Textarea({
  name,
  errors,
  rows = 5,
  ...rest
}: {
  name: string;
  errors?: FieldErrors;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      id={name}
      name={name}
      rows={rows}
      className={`${firstError(errors, name) ? CONTROL_BAD : CONTROL} resize-y leading-relaxed`}
      {...rest}
    />
  );
}

export function Select({
  name,
  errors,
  children,
  ...rest
}: {
  name: string;
  errors?: FieldErrors;
  children: ReactNode;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      id={name}
      name={name}
      className={`${firstError(errors, name) ? CONTROL_BAD : CONTROL} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10 [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 stroke=%22%230a1f14%22 stroke-width=%221.6%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')]`}
      {...rest}
    >
      {children}
    </select>
  );
}

/** A labelled checkbox that reads as a setting rather than a form control. */
export function Switch({
  name,
  label,
  hint,
  defaultChecked,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-forest-900/10 bg-mint-50/60 px-4 py-3.5 transition-colors hover:border-forest-900/20">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 shrink-0 accent-brand-500"
      />
      <span className="min-w-0">
        <span className="block text-[0.8125rem] font-semibold text-ink">
          {label}
        </span>
        {hint ? (
          <span className="mt-0.5 block text-xs leading-relaxed text-forest-900/50">
            {hint}
          </span>
        ) : null}
      </span>
    </label>
  );
}

/** Two columns on anything wider than a phone. */
export function FieldGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">{children}</div>
  );
}
