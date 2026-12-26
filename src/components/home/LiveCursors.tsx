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
    const W = () => el.clientWidth, H = () => el.clientHeight;
    // each cursor wanders between random targets in its own zone
    const st = items.map((_, i) => {
      const zx = (i % 5) / 5, zy = i < 5 && i !== 2 ? 0.08 : 0.5; // 2 = middle column: stay below his face
      const p = { x: (zx + 0.05 + Math.random() * 0.15) * W(), y: (zy + Math.random() * 0.3) * H() };
      return { p, t: { ...p }, zx, zy, next: 0 };
    });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      st.forEach((s, i) => {
        if (now > s.next) {
          s.t = { x: (s.zx + Math.random() * 0.22) * W(), y: (s.zy + 0.02 + Math.random() * 0.34) * H() };
          s.next = now + 1400 + Math.random() * 2600;
        }
        if (!reduced) {
          s.p.x += (s.t.x - s.p.x) * 0.018;
          s.p.y += (s.t.y - s.p.y) * 0.018;
        }
        items[i].style.transform = `translate3d(${s.p.x}px, ${s.p.y}px, 0)`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
