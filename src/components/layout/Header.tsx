"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import ServicesMenu, { Chevron, type ServiceLink } from "./ServicesMenu";
import type { ServiceMedia } from "./ServicePreview";
import ServiceIcon from "@/components/ServiceIcon";
import Available from "./Available";
import Monogram from "@/components/brand/Monogram";

export default function Header({ cv, services, media }: { cv: string; services: ServiceLink[]; media: ServiceMedia }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false); // services list in the phone menu
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Always visible; a soft shade sits behind it once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 ${scrolled && !open ? "is-scrolled" : ""}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6 md:gap-3 lg:gap-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-5">
          <Link href="/" className="group flex items-center gap-3" aria-label="Zain Qasim, home">
            <Monogram size={34} title="" className="text-fg" />
          </Link>
          <Available className="max-xl:hidden" />
          </div>

          <nav aria-label="Main" className="glass relative hidden items-center gap-1 rounded-[16px] p-1.5 md:flex">
            {NAV.map((n) => n.href === "/services" ? (
              <ServicesMenu key={n.href} services={services} media={media} active={isActive(n.href)} className="whitespace-nowrap px-2 py-2.5 text-[0.85rem] font-semibold leading-none lg:px-4 lg:text-[0.92rem]" />
            ) : (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="glass-btn whitespace-nowrap px-2 py-2.5 text-[0.85rem] lg:text-[0.92rem] font-semibold leading-none lg:px-4"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:justify-self-end">
            <a href={cv} download className="btn btn-primary whitespace-nowrap !min-h-[44px] !rounded-[14px] !px-4 text-[0.9rem] !font-bold lg:!px-5">
              Download CV <span aria-hidden>↓</span>
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="glass relative grid h-11 w-11 place-items-center rounded-[14px] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-bg transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile" className="wrap flex h-full flex-col justify-between gap-6 overflow-y-auto pb-[calc(88px+env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+24px)]">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => (
              <li key={n.href}>
                <div className="flex items-center justify-between overflow-hidden">
                <Link
                  href={n.href}
                  className={`block py-1 font-[family-name:var(--ff-display)] text-[2.4rem] font-semibold leading-[1.1] tracking-[-0.01em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-0" : "translate-y-full"
                  } ${pathname === n.href ? "text-lime" : "text-fg"}`}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                >
                  {n.label}
                </Link>
                {n.href === "/services" && (
                  <button type="button" aria-expanded={more} aria-controls="mobile-services" aria-label="Show all services" onClick={() => setMore((v) => !v)} className="grid h-11 w-11 place-items-center rounded-full border border-line-strong [&_svg]:h-4 [&_svg]:w-4">
                    <Chevron open={more} />
                  </button>
                )}
                </div>
                {n.href === "/services" && (
                  <ul id="mobile-services" hidden={!more} className="mb-2 border-l-2 border-lime pl-4">
                    {services.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className={`flex items-center gap-3 py-2.5 text-lg font-semibold ${pathname === s.href ? "text-lime" : "text-fg-2"}`}>
                          <ServiceIcon id={s.id} className="h-5 w-5 shrink-0 text-lime" />
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <a href={cv} download className="btn btn-primary w-full justify-center">
              Download CV
            </a>
            <p className="t-label text-fg-3">Lahore, Pakistan · Available for projects</p>
          </div>
        </nav>
      </div>
    </>
  );
}
