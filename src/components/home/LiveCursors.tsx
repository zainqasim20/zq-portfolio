"use client";

import { useEffect, useRef } from "react";
import ToolLogo from "@/components/about/ToolLogo";

/**
 * "Multiplayer" cursors of his tools drifting over the whole hero, each with a
 * big name tag. Slow, long glides across the screen, then a rest (Zain,
 * 2026-12-30: fast ones "crash into each other", tiny moves in one spot look
 * dead). Every route is checked against where the others will be, so two tags
 * never touch. They pass behind him, never rest on him, and stay above
 * everything marked data-keep-clear, so no text is ever covered. Pure decoration
 * (aria-hidden); stands still for reduced motion and stops off screen.
 */
/** `phone`: shown on phones too. Five at most: a sixth has no free place at 360 px. */
type Tag = { name: string; job: string; color: string; phone?: boolean };
const TAGS: Tag[] = [
  { name: "Claude", job: "building", color: "#c8ff3d", phone: true },
  { name: "ChatGPT", job: "researching", color: "#5eead4", phone: true },
  { name: "Figma", job: "designing", color: "#f87171", phone: true },
  { name: "CapCut", job: "editing", color: "#f2f2ee", phone: true },
  { name: "After Effects", job: "animating", color: "#b69cff" },
  { name: "Premiere Pro", job: "cutting", color: "#ff7ab6" },
  { name: "Claude Code", job: "coding", color: "#c8ff3d" },
  { name: "Claude Duet", job: "managing", color: "#c8ff3d", phone: true },
  { name: "Next.js", job: "shipping", color: "#fde047" },
];
const SPEED = 0.12; // px per ms, average over a glide
const GAP = 10; // px always kept free between two tags
const STEP = 60; // ms between two checks of a route
const between = (a: number, b: number) => a + Math.random() * (b - a);

export default function LiveCursors() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>("[data-cur]")].filter((it) => it.offsetWidth);
    const keep = [...el.parentElement!.querySelectorAll("[data-keep-clear]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // each cursor's current glide, so its place at any moment is known without measuring
    const path = items.map(() => ({ x0: -999, y0: -999, x: -999, y: -999, t: 0, ms: 0 }));
    const at = (j: number, time: number) => {
      const p = path[j];
      const k = p.ms ? Math.min(1, Math.max(0, (time - p.t) / p.ms)) : 1;
      const e = (1 - Math.cos(Math.PI * k)) / 2; // same curve as the CSS easing below
      return { x: p.x0 + (p.x - p.x0) * e, y: p.y0 + (p.y - p.y0) * e };
    };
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
    /** Would cursor i touch another one on this glide, or after it, until all the others rest too? */
    const clear = (i: number, to: { x: number; y: number }, now: number, ms: number) => {
      const from = path[i];
      const end = Math.max(now + ms, ...path.map((p) => p.t + p.ms)) + STEP;
      for (let t = now; t <= end; t += STEP) {
        const k = ms ? Math.min(1, (t - now) / ms) : 1;
        const e = (1 - Math.cos(Math.PI * k)) / 2;
        const x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e;
        for (let j = 0; j < path.length; j++) {
          if (j === i) continue;
          const o = at(j, t);
          if (x < o.x + size[j].w + GAP && x + size[i].w + GAP > o.x && y < o.y + size[j].h + GAP && y + size[i].h + GAP > o.y) return false;
        }
      }
      return true;
    };
    const time = (i: number, to: { x: number; y: number }) => Math.max(2200, Math.hypot(to.x - path[i].x, to.y - path[i].y) / SPEED);
    /** The best of some random places: far from here, far from the others, with a free way there. */
    const place = (i: number, now: number, glide: boolean) => {
      const { w, h } = size[i];
      const man = W < 768 ? Math.min(W * 0.17, W / 2 - w - 30) : Math.min(H * 0.22, W * 0.24); // half his width (phones: his body, tags may tuck behind an arm, a wide tag a little more)
      let best = null as { x: number; y: number } | null, score = -1e9;
      for (let k = 0; k < 120; k++) {
        const to = { x: between(6, W - w - 6), y: between(top, floor - h) };
        const { x, y } = to;
        const onHim = y + h > H * 0.17 && x + w > W / 2 - man && x < W / 2 + man;
        if (onHim) continue;
        let gap = 420;
        path.forEach((p, j) => j !== i && (gap = Math.min(gap, Math.hypot(p.x - x, (p.y - y) * 2.4))));
        const s = gap + (glide ? Math.min(Math.hypot(path[i].x - x, path[i].y - y), W * 0.7) * 0.6 : 0);
        if (s > score && clear(i, to, now, glide ? time(i, to) : 0)) [best, score] = [to, s];
      }
      return best;
    };
    /** Sends one cursor to its next place; the browser glides it there (CSS transition). Returns how long that takes, 0 if no way is free yet. */
    const go = (i: number, glide = true) => {
      const now = performance.now();
      const to = place(i, now, glide);
      if (!to) return 0;
      const ms = glide ? time(i, to) : 0;
      path[i] = { x0: path[i].x, y0: path[i].y, ...to, t: now, ms };
      items[i].style.transition = glide ? `transform ${Math.round(ms)}ms cubic-bezier(0.37, 0, 0.63, 1)` : "none";
      items[i].style.transform = `translate3d(${to.x.toFixed(1)}px, ${to.y.toFixed(1)}px, 0)`;
      return ms;
    };
    const next = (i: number, wait: number) => {
      timers[i] = window.setTimeout(() => {
        const ms = go(i);
        next(i, ms ? ms + between(1200, 3200) : 500);
      }, wait);
    };
    const start = () => items.forEach((_, i) => next(i, Math.max(0, path[i].t + path[i].ms - performance.now()) + between(0, 2500)));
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
        <div key={t.name} data-cur style={{ transform: "translate3d(-999px, 0, 0)" /* out of sight until it has a place */ }} className={`absolute left-0 top-0 will-change-transform ${t.phone ? "" : "max-md:hidden"}`}>
          <svg viewBox="0 0 16 18" className={`drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] w-4 md:w-[22px]`}>
            <path d="M1 1l13 7-6 1.6L5.4 16z" fill={t.color} stroke="#080808" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
            <span className="ml-3 mt-0.5 flex w-max items-center gap-1.5 rounded-[9px] py-1 pl-1 pr-2.5 text-[11px] font-bold text-ink shadow-[0_8px_22px_rgba(0,0,0,0.45)] md:ml-5 md:gap-2 md:rounded-[11px] md:text-[13px] xl:pr-3.5 xl:text-[15px]" style={{ background: t.color }}>
              <ToolLogo name={t.name} tile size={18} className="xl:scale-110" />
              <span>
                {t.name} <span className="font-medium opacity-65 max-xl:hidden">{t.job}</span>
              </span>
            </span>
        </div>
      ))}
    </div>
  );
}
