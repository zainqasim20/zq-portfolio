"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import LocalTime from "./LocalTime";

export default function Header({ cv }: { cv: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up. Never hides near the top.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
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
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? "-translate-y-full" : ""
        } ${scrolled && !open ? "border-b border-line/70 bg-bg/75 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="Zain Qasim, home">
            {/* Text wordmark until Zain's new logo arrives */}
            <span className="font-[family-name:var(--ff-display)] text-[1.25rem] font-semibold leading-none">
              Zain Qasim<span className="text-lime">.</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden h-full items-stretch gap-1 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`group/n relative flex items-center px-4 text-[0.95rem] font-semibold transition-colors duration-300 ${
                  isActive(n.href) ? "text-fg" : "text-fg-2 hover:text-fg"
                }`}
              >
                {n.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-4 bottom-0 h-[3px] origin-left rounded-t-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive(n.href) ? "scale-x-100" : "scale-x-0 group-hover/n:scale-x-50"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="t-label hidden items-center gap-2 text-fg-3 lg:flex" title="Zain's local time">
              <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
              Lahore <LocalTime />
            </span>
            <a href={cv} download className="btn btn-ghost hidden !min-h-[40px] !px-4 text-[0.85rem] sm:inline-flex">
              Download CV
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line-strong md:hidden"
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
        <nav aria-label="Mobile" className="wrap flex h-full flex-col justify-between pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+24px)]">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => (
              <li key={n.href} className="overflow-hidden">
                <Link
                  href={n.href}
                  className={`block py-1 font-[family-name:var(--ff-display)] text-[2.4rem] font-semibold leading-[1.1] tracking-[-0.01em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-0" : "translate-y-full"
                  } ${pathname === n.href ? "text-lime" : "text-fg"}`}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                >
                  {n.label}
                </Link>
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
