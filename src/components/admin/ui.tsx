import Link from "next/link";
import type { ReactNode } from "react";
import type { FieldErrors } from "@/lib/admin/api";
import type { EnquiryStatus, Pagination } from "@/lib/admin/types";
import Icon, { type IconName } from "./Icon";

/* ---------------------------------------------------------------- layout */

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-forest-900/8 pb-6">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="display mt-1.5 text-3xl text-ink sm:text-[2.125rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest-900/60">
            {description}
          </p>
        ) : null}
      </div>
      {children ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {children}
        </div>
      ) : null}
    </header>
  );
}

export function Card({
  title,
  description,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-card border border-forest-900/8 bg-white p-6 sm:p-7 ${className}`}
    >
      {title ? (
        <div className="mb-5">
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-forest-900/55">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function EmptyState({
  icon = "box",
  title,
  description,
  action,
}: {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-card border border-dashed border-forest-900/15 bg-white/60 px-6 py-16 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-mint-100 text-brand-600">
        <Icon name={icon} className="size-6" />
      </span>
      <p className="mt-4 text-base font-semibold text-ink">{title}</p>
      {description ? (
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-forest-900/55">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- buttons */

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-55";

export const buttonStyles = {
  primary: `${BUTTON_BASE} bg-brand-500 text-white hover:bg-brand-600`,
  secondary: `${BUTTON_BASE} border border-forest-900/12 bg-white text-ink hover:border-forest-900/25`,
  quiet: `${BUTTON_BASE} text-forest-900/60 hover:bg-forest-900/5 hover:text-ink`,
  danger: `${BUTTON_BASE} border border-red-200 bg-white text-red-700 hover:border-red-300 hover:bg-red-50`,
};

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  icon?: IconName;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonStyles[variant]}>
      {icon ? <Icon name={icon} className="size-4" /> : null}
      {children}
    </Link>
  );
}

/* --------------------------------------------------------------- feedback */

export function Alert({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "error";
  children: ReactNode;
}) {
  const tones = {
    info: "border-forest-900/10 bg-mint-50 text-forest-900",
    success: "border-brand-500/25 bg-mint-100 text-brand-700",
    error: "border-red-200 bg-red-50 text-red-800",
  };

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${tones[tone]}`}
    >
      {tone === "success" ? (
        <Icon name="check" className="mt-0.5 size-4 shrink-0" />
      ) : null}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Everything the API complained about that no single field owns. */
export function ErrorSummary({ errors }: { errors?: FieldErrors }) {
  const stray = Object.entries(errors ?? {}).filter(
    ([key]) => key === "user" || key === "values",
  );

  if (stray.length === 0) {
    return null;
  }

  return (
    <Alert tone="error">
      {stray.map(([key, messages]) => (
        <p key={key}>{messages[0]}</p>
      ))}
    </Alert>
  );
}

const STATUS_TONES: Record<EnquiryStatus, string> = {
  new: "bg-lime-accent/25 text-forest-800",
  in_progress: "bg-mint-200 text-brand-700",
  quoted: "bg-amber-100 text-amber-800",
  won: "bg-brand-500 text-white",
  closed: "bg-forest-900/8 text-forest-900/60",
};

export function StatusBadge({
  status,
  label,
}: {
  status: EnquiryStatus;
  label: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide ${
        STATUS_TONES[status] ?? STATUS_TONES.closed
      }`}
    >
      {label}
    </span>
  );
}

export function StateBadge({ published }: { published: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
        published ? "text-brand-600" : "text-forest-900/45"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${published ? "bg-brand-500" : "bg-forest-900/25"}`}
      />
      {published ? "Published" : "Draft"}
    </span>
  );
}

/* ------------------------------------------------------------------ table */

export function Table({
  head,
  children,
}: {
  head: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-card border border-forest-900/8 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-forest-900/8 bg-mint-50/70 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-forest-900/50">
              {head}
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-900/6">{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export function Th({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return <th className={`px-5 py-3.5 font-semibold ${className}`}>{children}</th>;
}

export function Td({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return <td className={`px-5 py-4 align-middle ${className}`}>{children}</td>;
}

/** A small square preview that falls back to the brand gradient. */
export function Thumb({
  src,
  alt = "",
  className = "size-11",
}: {
  src?: string | null;
  alt?: string;
  className?: string;
}) {
  if (!src) {
    return (
      <span
        aria-hidden="true"
        className={`block shrink-0 rounded-xl bg-linear-to-br from-mint-200 to-brand-500 ${className}`}
      />
    );
  }

  return (
    // The CMS serves uploads from its own origin and site photography from the
    // site's, so this is deliberately a plain img rather than next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`shrink-0 rounded-xl object-cover ${className}`}
    />
  );
}

/* -------------------------------------------------------------- paginator */

export function Pager({
  pagination,
  basePath,
  query = {},
}: {
  pagination: Pagination;
  basePath: string;
  query?: Record<string, string | undefined>;
}) {
  if (pagination.lastPage <= 1) {
    return null;
  }

  const href = (page: number) => {
    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(query)) {
      if (value) {
        params.set(key, value);
      }
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    const search = params.toString();

    return search ? `${basePath}?${search}` : basePath;
  };

  const { page, lastPage, total } = pagination;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm"
    >
      <p className="text-forest-900/50">
        Page {page} of {lastPage} · {total} in total
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link href={href(page - 1)} className={buttonStyles.secondary}>
            Previous
          </Link>
        ) : null}
        {page < lastPage ? (
          <Link href={href(page + 1)} className={buttonStyles.secondary}>
            Next
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
