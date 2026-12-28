"use client";

import { useEffect, useRef } from "react";

/**
 * Figma-style "multiplayer" cursors drifting around the hero, each with a
 * coloured name tag (Zain's tools). Pure decoration (aria-hidden); frozen for
 * reduced-motion visitors.
 */
const TAGS = [
  { name: "Figma", color: "#c8ff3d", ink: "#080808" },
  { name: "Claude", color: "#ff7ab6", ink: "#080808" },
  { name: "Next.js", color: "#f2f2ee", ink: "#080808" },
  { name: "After Effects", color: "#b69cff", ink: "#080808" },
  { name: "WordPress", color: "#5eead4", ink: "#080808" },
  { name: "Photoshop", color: "#fde047", ink: "#080808" },
  { name: "ChatGPT", color: "#f87171", ink: "#080808" },
  { name: "Illustrator", color: "#c8ff3d", ink: "#080808" },
  { name: "CapCut", color: "#f2f2ee", ink: "#080808" },
];

export default function LiveCursors() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>("[data-cur]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let on = false;
    // Each cursor wanders between random targets in its own zone. Only the
    // target is set here; the browser glides there by itself (CSS transition).
    const go = (i: number, first = false) => {
      const zx = (i % 5) / 5, zy = i < 5 && i !== 2 ? 0.08 : 0.5; // 2 = middle column: stay below his face
      const x = (zx + (first ? 0.05 : 0) + Math.random() * (first ? 0.15 : 0.22)) * el.clientWidth;
      const y = (zy + 0.02 + Math.random() * (first ? 0.28 : 0.34)) * el.clientHeight;
      items[i].style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const next = (i: number) => {
      timers[i] = window.setTimeout(() => {
        go(i);
        next(i);
      }, 1400 + Math.random() * 2600);
    };
    items.forEach((_, i) => go(i, true));
    if (reduced) return;
    requestAnimationFrame(() => items.forEach((it) => (it.style.transition = "transform 3.6s cubic-bezier(0.16, 0.7, 0.3, 1)")));
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      items.forEach((_, i) => (on ? next(i) : clearTimeout(timers[i])));
    });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={root} aria-hidden className="live-cursors pointer-events-none absolute inset-0 z-[3] overflow-hidden">
      {TAGS.map((t, i) => (
        <div key={t.name} data-cur className={`absolute left-0 top-0 will-change-transform ${i > 4 ? "max-md:hidden" : ""}`}>
          <svg width="16" height="18" viewBox="0 0 16 18" className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <path d="M1 1l13 7-6 1.6L5.4 16z" fill={t.color} stroke="#080808" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span className="ml-3 mt-0.5 block w-max rounded-[6px] px-2 py-0.5 text-[11px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.35)]" style={{ background: t.color, color: t.ink }}>
            {t.name}
          </span>
        </div>
      ))}
    </div>
  );
}
