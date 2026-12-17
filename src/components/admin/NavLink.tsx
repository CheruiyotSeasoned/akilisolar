"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";

/**
 * One row of the sidebar. The dashboard matches only itself; every other
 * section stays lit while you are inside it, including on its edit screens.
 */
export default function NavLink({
  href,
  icon,
  label,
  badge,
}: {
  href: string;
  icon: IconName;
  label: string;
  badge?: number;
}) {
  const pathname = usePathname();
  const active =
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
        active
          ? "bg-white/12 text-white"
          : "text-white/55 hover:bg-white/6 hover:text-white/90"
      }`}
    >
      <Icon
        name={icon}
        className={`size-5 shrink-0 ${active ? "text-lime-accent" : "text-white/40 group-hover:text-white/70"}`}
      />
      <span className="flex-1 truncate">{label}</span>
      {badge ? (
        <span className="rounded-full bg-lime-accent px-2 py-0.5 text-[0.6875rem] font-bold text-forest-900">
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
    </Link>
  );
}
