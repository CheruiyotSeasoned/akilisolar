"use client";

import type { ReactNode } from "react";
import { ArrowBadge } from "./ui";
import { openSurveyDialog } from "./SurveyDialog";

/** Href sentinel: any nav entry pointing here opens the survey dialog. */
export const SURVEY_HREF = "#survey";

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

/** Pill button, matching ArrowButton, that opens the dialog instead of navigating. */
export default function SurveyTrigger({
  children,
  variant = "brand",
  className = "",
}: {
  children: ReactNode;
  variant?: "brand" | "dark" | "light" | "outline";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={openSurveyDialog}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors duration-300 ${shells[variant]} ${className}`}
    >
      {children}
      <ArrowBadge className={badges[variant]} />
    </button>
  );
}

/** Plain text trigger, for use inside nav and footer link lists. */
export function SurveyLink({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" onClick={openSurveyDialog} className={className}>
      {children}
    </button>
  );
}
