"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { nav } from "@/lib/content";
import { SURVEY_HREF, SurveyLink } from "./SurveyTrigger";
import { ArrowButton } from "./ui";

const primary = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Profile", href: "/profile" },
  { label: "Projects", href: "/portfolio" },
  { label: "Shop", href: "/shop" },
  { label: "News", href: "/news" },
];

export function Wordmark({ surface = "dark" }: { surface?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label="Chagika home"
      // The lockup is green on white, so on dark surfaces it sits on a white chip.
      className={`inline-flex items-center ${
        surface === "dark" ? "rounded-2xl bg-white px-3 py-1" : ""
      }`}
    >
      <Image
        src="/images/chagika-logo.jpg"
        alt="Chagika — Powering Kenya's Digital Agenda"
        width={1600}
        height={533}
        priority
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the mobile drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      {/* Sits above the mobile drawer so the close button stays reachable */}
      <div className="shell relative z-50">
        <div
          className={`flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? "bg-forest-900/85 shadow-lg shadow-forest-900/20 backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <Wordmark />

          <nav className="hidden items-center gap-1 lg:flex">
            {primary.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? "text-lime-accent"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors group-hover:text-white"
              >
                Solutions
                <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl shadow-forest-900/15">
                  {[...nav.solutions, ...nav.company.slice(0, 2)].map(
                    (item, i) => (
                      <Link
                        key={`${item.href}-${i}`}
                        href={item.href}
                        className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink/75 transition-colors hover:bg-mint-100 hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    ),
                  )}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <ArrowButton href="/contact" variant="dark" className="hidden sm:inline-flex">
              Get in Touch
            </ArrowButton>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full bg-white text-ink lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-5">
                {open ? (
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 z-40 overflow-y-auto bg-forest-900 px-5 pb-16 pt-28 lg:hidden">
          {/* Any link or trigger inside closes the drawer, including same-route taps */}
          <nav className="space-y-8" onClick={() => setOpen(false)}>
            <MobileGroup title="Menu" items={primary} />
            <MobileGroup title="Solutions" items={nav.solutions} />
            <MobileGroup title="Company" items={nav.company} />
            <MobileGroup title="More" items={nav.more} />
          </nav>
          <ArrowButton href="/contact" variant="light" className="mt-10">
            Get in Touch
          </ArrowButton>
        </div>
      )}
    </header>
  );
}

function MobileGroup({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-lime-accent">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item, i) => {
          const cls =
            "block py-1.5 text-2xl font-semibold tracking-tight text-white/85 transition-colors hover:text-lime-accent";
          return (
            <li key={`${item.href}-${i}`}>
              {item.href === SURVEY_HREF ? (
                <SurveyLink className={cls}>{item.label}</SurveyLink>
              ) : (
                <Link href={item.href} className={cls}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
