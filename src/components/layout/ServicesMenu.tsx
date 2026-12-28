"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type ServiceLink = { href: string; label: string };

export const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" aria-hidden className={`h-3 w-3 fill-none stroke-current transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

/** "Services" in the navbar: the word opens the overview, the arrow (or resting the mouse on it) lists every service. */
export default function ServicesMenu({ services, active, className }: { services: ServiceLink[]; active: boolean; className: string }) {
  const pathname = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (box.current?.contains(document.activeElement)) button.current?.focus();
    };
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
    };
  }, [open]);

  return (
    <div
      ref={box}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <div className="glass-btn flex items-center" data-current={active || undefined}>
        <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} onClick={() => setOpen(false)} className={`${className} !pr-1`}>
          Services
        </Link>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="services-menu"
          aria-label="Show all services"
          // the mouse has already opened it by resting here, so a mouse click must not close it again
          onClick={(e) => setOpen((v) => (e.detail > 0 && (e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !v))}
          className="grid self-stretch place-items-center pl-1 pr-2.5"
        >
          <Chevron open={open} />
        </button>
      </div>
      {/* pt-3 bridges the gap, so the menu stays open on the way down */}
      <div id="services-menu" className={`absolute left-1/2 top-full w-[280px] -translate-x-1/2 pt-3 transition-[opacity,visibility] duration-200 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <ul className="rounded-[18px] border border-line-strong bg-surface p-2 shadow-2xl">
          {services.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                aria-current={pathname === s.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="block rounded-[12px] px-4 py-3 text-[0.95rem] font-semibold text-fg transition-colors hover:bg-accent hover:text-ink focus-visible:bg-accent focus-visible:text-ink aria-[current=page]:text-lime aria-[current=page]:hover:text-ink"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
