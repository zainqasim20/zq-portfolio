"use client";

import { useEffect, useRef } from "react";
import ToolLogo from "@/components/about/ToolLogo";

/**
 * "Multiplayer" cursors of his tools flying around the whole hero, each with a
 * big name tag. Fast and across the full width (Zain, 2026-12-30: slow little
 * moves in one place looked dead). They fly behind him, never stop on him or on
 * each other, and stay above everything marked data-keep-clear (the headline and
 * the text box), so no text is ever covered. Pure decoration (aria-hidden);
 * stands still for reduced motion and stops off screen.
 */
type Tag = { name: string; job: string; color: string; phone?: boolean };
const TAGS: Tag[] = [
  { name: "Claude", job: "building", color: "#c8ff3d", phone: true },
  { name: "ChatGPT", job: "researching", color: "#5eead4", phone: true },
  { name: "Figma", job: "designing", color: "#f87171", phone: true },
  { name: "CapCut", job: "editing", color: "#f2f2ee", phone: true },
  { name: "After Effects", job: "animating", color: "#b69cff" },
  { name: "Premiere Pro", job: "cutting", color: "#ff7ab6" },
  { name: "Claude Code", job: "coding", color: "#c8ff3d" },
  { name: "Next.js", job: "shipping", color: "#fde047", phone: true },
];
const SPEED = 0.55; // px per ms
const between = (a: number, b: number) => a + Math.random() * (b - a);

export default function LiveCursors() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>("[data-cur]")].filter((it) => it.offsetWidth);
    const keep = [...el.parentElement!.querySelectorAll("[data-keep-clear]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = items.map(() => ({ x: -999, y: -999 }));
    const timers: number[] = [];
    let on = false;
    // sizes are read here only, not on every move
    let W = 0, H = 0, top = 0, floor = 0, size: { w: number; h: number }[] = [];
    const measure = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      const t = el.getBoundingClientRect().top;
      top = parseFloat(getComputedStyle(el).getPropertyValue("--header-h")) || 72;
      floor = Math.min(...keep.map((k) => k.getBoundingClientRect().top - t)) - 28;
      size = items.map((it) => ({ w: it.offsetWidth, h: it.offsetHeight }));
    };
    /** A free place anywhere in the hero: the best of some random ones, far from the others and far from where it is now. */
    const place = (i: number) => {
      const { w, h } = size[i];
      const man = Math.min(H * 0.22, W * 0.24); // half his width
      let best = { x: 8, y: top }, score = -1e9;
      for (let k = 0; k < 24; k++) {
        const x = between(6, W - w - 6), y = between(top, floor - h);
        let gap = 420;
        pos.forEach((p, j) => j !== i && (gap = Math.min(gap, Math.hypot(p.x - x, (p.y - y) * 2.4))));
        const onHim = y + h > H * 0.17 && x + w > W / 2 - man && x < W / 2 + man;
        const s = gap + Math.min(Math.hypot(pos[i].x - x, pos[i].y - y), W * 0.7) * 0.35 - (onHim ? 1000 : 0);
        if (s > score) [best, score] = [{ x, y }, s];
      }
      return best;
    };
    /** Sends one cursor to its next place; the browser glides it there (CSS transition). Returns how long that takes. */
    const go = (i: number, glide = true) => {
      const to = place(i);
      const ms = glide ? Math.min(2000, Math.max(650, Math.hypot(to.x - pos[i].x, to.y - pos[i].y) / SPEED)) : 0;
      pos[i] = to;
      items[i].style.transition = glide ? `transform ${Math.round(ms)}ms cubic-bezier(0.5, 0.05, 0.2, 1)` : "none";
      items[i].style.transform = `translate3d(${to.x.toFixed(1)}px, ${to.y.toFixed(1)}px, 0)`;
      return ms;
    };
    const next = (i: number, wait: number) => {
      timers[i] = window.setTimeout(() => next(i, go(i) + between(200, 900)), wait);
    };
    const start = () => items.forEach((_, i) => next(i, between(0, 900)));
    const stop = () => timers.forEach(clearTimeout);

    measure();
    items.forEach((_, i) => go(i, false));
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      stop();
      if (on) {
        measure();
        start();
      }
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      stop();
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
