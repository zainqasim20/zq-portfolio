"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** App-style bottom tab bar on phones (like Danyal EditX). About + CV stay in the top menu. */
const TABS = [
  { href: "/", label: "Home", d: "M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  { href: "/work", label: "Projects", d: "M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2h8A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" },
  { href: "/services", label: "Services", d: "M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" },
  { href: "/motion", label: "Motion", d: "M4 5h16v14H4zM10 9v6l5-3z" },
  { href: "/ai-lab", label: "AI Lab", d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" },
  { href: "/contact", label: "Contact", d: "M4 5h16v12H8l-4 4z" },
];

export default function BottomTabs() {
  const path = usePathname();
  const active = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-6">
        {TABS.map((t) => {
          const on = active(t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition-colors ${on ? "text-fg" : "text-fg-3"}`}
              >
                <span aria-hidden className={`absolute left-1/2 top-0 h-[3px] w-8 -translate-x-1/2 rounded-b-full bg-accent transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`} />
                <svg viewBox="0 0 24 24" className={`h-[22px] w-[22px] fill-none stroke-current ${on ? "text-lime" : ""}`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={t.d} />
                </svg>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
