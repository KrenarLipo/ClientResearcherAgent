"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string; group?: string };

/** Sidebar links on desktop, a scrollable tab row on mobile. */
export function AccountNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/dashboard" || href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav aria-label="Account" className="-mx-5 overflow-x-auto px-5 lg:mx-0 lg:overflow-visible lg:px-0">
      <ul className="flex gap-1 lg:flex-col lg:gap-0.5">
        {items.map((item, i) => {
          const active = isActive(item.href);
          const heading = item.group && item.group !== items[i - 1]?.group ? item.group : null;
          return (
            <li key={item.href} className="shrink-0">
              {heading && <p className="eyebrow mb-2 mt-6 hidden text-stone lg:block">{heading}</p>}
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors lg:border-b-0 lg:border-l-2 lg:px-4 ${
                  active
                    ? "border-copper bg-paper-deep text-ink"
                    : "border-transparent text-ink/65 hover:bg-paper-deep/60 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
