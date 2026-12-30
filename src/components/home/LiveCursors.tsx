"use client";

import { useEffect, useRef } from "react";
import ToolLogo from "@/components/about/ToolLogo";

/**
 * "Multiplayer" cursors drifting around the hero, each with a name tag. The AI,
 * video, design and code tools are equal (Zain, 2026-12-29/30): big tags with a logo and
 * what they are doing, two loose columns on each side, each in its own area so they never pile up. They pass behind him, so none crosses his face, and stay
 * above everything marked data-keep-clear (the text box, the headline). Pure decoration (aria-hidden); frozen for reduced motion.
 */
type Zone = [x0: number, x1: number, y0: number, y1: number];
/** `at`/`phone`: where the tag may wander (share of the hero), beside him and clear of the headline and the text box. No `phone` = hidden there. */
type Tag = { name: string; job: string; color: string; at: Zone; phone?: Zone };
const TAGS: Tag[] = [
  // left of him, top to bottom
  { name: "Claude", job: "building", color: "#c8ff3d", at: [0.02, 0.06, 0.11, 0.15], phone: [0.01, 0.03, 0.17, 0.18] },
  { name: "After Effects", job: "animating", color: "#b69cff", at: [0.2, 0.23, 0.22, 0.27] },
  { name: "CapCut", job: "editing", color: "#f2f2ee", at: [0.03, 0.07, 0.35, 0.4], phone: [0.72, 0.74, 0.43, 0.46] },
  { name: "Figma", job: "designing", color: "#f87171", at: [0.21, 0.25, 0.48, 0.54], phone: [0.01, 0.02, 0.27, 0.29] },
  // right of him
  { name: "ChatGPT", job: "researching", color: "#5eead4", at: [0.62, 0.65, 0.1, 0.13], phone: [0.65, 0.68, 0.17, 0.2] },
  { name: "Next.js", job: "shipping", color: "#d6d3c8", at: [0.83, 0.86, 0.19, 0.24] },
  { name: "Premiere Pro", job: "cutting", color: "#ff7ab6", at: [0.65, 0.69, 0.31, 0.36] },
  { name: "OpenAI", job: "running agents", color: "#fde047", at: [0.81, 0.83, 0.42, 0.47], phone: [0.01, 0.02, 0.43, 0.46] },
  { name: "Claude Code", job: "coding", color: "#c8ff3d", at: [0.64, 0.67, 0.53, 0.57] },
];

export default function LiveCursors() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>("[data-cur]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const keep = [...el.parentElement!.querySelectorAll("[data-keep-clear]")];
    const timers: number[] = [];
    let on = false;
    // Each cursor wanders between random targets in its own zone. Only the
    // target is set here; the browser glides there by itself (CSS transition).
    const go = (i: number) => {
      const [x0, x1, y0, y1] = (innerWidth < 768 && TAGS[i].phone) || TAGS[i].at;
      const x = Math.min((x0 + Math.random() * (x1 - x0)) * el.clientWidth, el.clientWidth - items[i].offsetWidth - 8);
      let y = (y0 + Math.random() * (y1 - y0)) * el.clientHeight;
      // never behind text: whatever the screen size, stop above the box below it
      const top = el.getBoundingClientRect().top;
      for (const k of keep) {
        const r = k.getBoundingClientRect();
        if (x + items[i].offsetWidth > r.left && x < r.right && r.top - top > el.clientHeight * 0.3) y = Math.min(y, r.top - top - items[i].offsetHeight - 24);
      }
      items[i].style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const next = (i: number) => {
      timers[i] = window.setTimeout(() => {
        go(i);
        next(i);
      }, 1400 + Math.random() * 2600);
    };
    items.forEach((_, i) => go(i));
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
    <div ref={root} aria-hidden className="live-cursors pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {TAGS.map((t) => (
        <div key={t.name} data-cur className={`absolute left-0 top-0 will-change-transform ${t.phone ? "" : "max-md:hidden"}`}>
          <svg viewBox="0 0 16 18" className={`drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] w-4 md:w-[22px]`}>
            <path d="M1 1l13 7-6 1.6L5.4 16z" fill={t.color} stroke="#080808" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
            <span className="ml-3 mt-0.5 flex w-max items-center gap-1.5 rounded-[9px] py-1 pl-1 pr-2.5 text-[11px] font-bold text-ink shadow-[0_8px_22px_rgba(0,0,0,0.45)] md:ml-5 md:gap-2 md:rounded-[11px] md:pr-3.5 md:text-[15px]" style={{ background: t.color }}>
              <ToolLogo name={t.name} tile size={18} className="md:scale-110" />
              <span>
                {t.name} <span className="font-medium opacity-65 max-md:hidden">{t.job}</span>
              </span>
            </span>
        </div>
      ))}
    </div>
  );
}
