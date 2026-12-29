"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ServiceIcon from "@/components/ServiceIcon";

/** `image` = real work of that service, on that brand's colour. */
export type ServiceLink = { href: string; id: string; label: string; short: string; image: string; stage: string };

export const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" aria-hidden className={`h-3 w-3 fill-none stroke-current transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

/**
 * "Services" in the navbar: the word opens the overview, the arrow (or resting
 * the mouse on it) opens a panel: every service with its icon and one line, and
 * real work on the right that follows the service under the mouse.
 */
export default function ServicesMenu({ services, active, className }: { services: ServiceLink[]; active: boolean; className: string }) {
  const pathname = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false); // pictures load the first time the panel opens
  const [at, setAt] = useState(0);
  const leave = useRef(0);
  const show = () => {
    clearTimeout(leave.current);
    setUsed(true);
    setOpen(true);
  };
  useEffect(() => () => clearTimeout(leave.current), []);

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
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      // a short wait, so a mouse that slips off the edge does not close it
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") leave.current = window.setTimeout(() => setOpen(false), 160);
      }}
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
          onClick={(e) => (open && !(e.detail > 0 && (e.nativeEvent as PointerEvent).pointerType === "mouse") ? setOpen(false) : show())}
          className="grid self-stretch place-items-center pl-1 pr-2.5"
        >
          <Chevron open={open} />
        </button>
      </div>
      {/* centred under the whole navbar box; pt-3 bridges the gap, so it stays open on the way down */}
      <div id="services-menu" className={`services-menu absolute left-1/2 top-full w-[min(760px,calc(100vw-32px))] pt-3 ${open ? "is-open" : ""}`}>
        <div className="grid grid-cols-[1.15fr_1fr] gap-2 rounded-[26px] border border-line-strong bg-[#101010] p-2.5 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.95)]">
          <ul>
            {services.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  aria-current={pathname === s.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  onPointerEnter={() => setAt(i)}
                  onFocus={() => setAt(i)}
                  className={`flex items-center gap-3.5 rounded-[18px] p-3 transition-colors duration-200 ${at === i ? "bg-white/[0.07]" : ""}`}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] transition-colors duration-200 ${at === i ? "bg-accent text-ink" : "bg-white/[0.07] text-lime"}`}>
                    <ServiceIcon id={s.id} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block font-[family-name:var(--ff-display)] text-[1.02rem] font-semibold leading-tight ${pathname === s.href ? "text-lime" : "text-fg"}`}>{s.label}</span>
                    <span className="mt-1 block text-[0.82rem] leading-snug text-fg-2">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" onClick={() => setOpen(false)} className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[18px]">
            {services.map((s, i) => (
              <span key={s.href} aria-hidden className={`absolute inset-0 transition-opacity duration-300 ${at === i ? "opacity-100" : "opacity-0"}`} style={{ background: s.stage }}>
                {used && (
                  <span className={`absolute left-6 right-0 top-6 aspect-[16/11] overflow-hidden rounded-l-[12px] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${at === i ? "" : "translate-y-5"}`}>
                    <Image src={s.image} alt="" fill quality={90} sizes="340px" className="object-cover object-left-top" />
                  </span>
                )}
              </span>
            ))}
            <span className="relative m-2 flex items-center justify-between rounded-[14px] bg-[#080808] px-4 py-3 text-[0.92rem] font-semibold text-fg transition-colors group-hover:bg-accent group-hover:text-ink">
              See all services <span aria-hidden>→</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
