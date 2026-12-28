"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hover label. The normal system cursor is ALWAYS kept (Zain: visitors must
 * see a normal pointer). Elements with data-cursor="View" (or any short word)
 * show a small lime label bubble that follows beside the pointer.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    setOn(true);

    let x = -100, y = -100, cx = x, cy = y, raf = 0, visible = false;
    const el = dot.current!;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (t?.dataset.cursor) {
        if (!visible) {
          visible = true;
          cx = x;
          cy = y;
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(loop);
        }
        el.style.opacity = "1";
        setLabel(t.dataset.cursor);
        el.dataset.state = "label";
      } else {
        visible = false;
        el.style.opacity = "0";
        el.dataset.state = "";
      }
    };
    const leave = () => {
      visible = false;
      el.style.opacity = "0";
    };
    // runs only while the label shows
    const loop = () => {
      if (!visible) return;
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
          };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      hidden={!on}
      className="cursor pointer-events-none fixed left-0 top-0 z-[90] opacity-0 transition-opacity duration-300"
    >
      <div className="cursor-inner">{label && <span>{label}</span>}</div>
      <style>{`
        .cursor-inner{position:absolute;left:18px;top:18px;width:0;height:0;border-radius:999px;background:var(--lime);display:grid;place-items:center;
          transition:width .35s var(--ease-out),height .35s var(--ease-out)}
        .cursor[data-state=label] .cursor-inner{width:72px;height:72px;box-shadow:0 10px 30px -8px rgba(200,255,61,.45)}
        .cursor-inner span{font:600 11px/1 var(--ff-body);letter-spacing:.1em;text-transform:uppercase;color:#080808}
      `}</style>
    </div>
  );
}
