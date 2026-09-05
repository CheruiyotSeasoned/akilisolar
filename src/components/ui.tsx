import Link from "next/link";
import type { ReactNode } from "react";

/** The circular arrow badge that rides inside every CTA pill in both designs. */
export function ArrowBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-4">
        <path
          d="M7 17 17 7M8 7h9v9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "brand" | "dark" | "light" | "outline";
  className?: string;
};

const shells: Record<string, string> = {
  brand: "bg-brand-500 text-white hover:bg-brand-600",
  dark: "bg-forest-800 text-white hover:bg-forest-900",
  light: "bg-white text-ink hover:bg-mint-100",
  outline:
    "border border-forest-800/20 text-ink hover:border-forest-800/50 hover:bg-white",
};

const badges: Record<string, string> = {
  brand: "bg-white text-brand-600",
  dark: "bg-lime-accent text-forest-900",
  light: "bg-brand-500 text-white",
  outline: "bg-brand-500 text-white",
};

export function ArrowButton({
  href,
  children,
  variant = "brand",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors duration-300 ${shells[variant]} ${className}`}
    >
      {children}
      <ArrowBadge className={badges[variant]} />
    </Link>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
        tone === "light" ? "text-lime-accent" : "text-brand-600"
      }`}
    >
      <span className="inline-block size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

/**
 * Section heading in the reference style: one phrase in ink, an accent phrase in
 * green, then the remainder back in ink.
 */
export function SplitHeading({
  lead,
  accent,
  trail,
  tone = "dark",
  className = "",
}: {
  lead?: string;
  accent: string;
  trail?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <h2
      className={`display text-4xl sm:text-5xl lg:text-[3.4rem] ${
        tone === "light" ? "text-white" : "text-ink"
      } ${className}`}
    >
      {lead ? `${lead} ` : ""}
      <span className={tone === "light" ? "text-lime-accent" : "text-brand-500"}>
        {accent}
      </span>
      {trail ? ` ${trail}` : ""}
    </h2>
  );
}
