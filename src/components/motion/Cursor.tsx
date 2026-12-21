"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Contextual desktop cursor. Elements can set data-cursor="View" (or any
 * short word) to show a label. Only on fine pointers with hover and when
 * motion is allowed; everyone else keeps the system cursor.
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
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, cx = x, cy = y, raf = 0, visible = false;
    const el = dot.current!;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        cx = x;
        cy = y;
        el.style.opacity = "1";
      }
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, [role=button], input, textarea, select");
      if (!t) {
        setLabel(null);
        el.dataset.state = "";
      } else if (t.dataset.cursor) {
        setLabel(t.dataset.cursor);
        el.dataset.state = "label";
      } else if (t.matches("input, textarea, select")) {
        setLabel(null);
        el.dataset.state = "text";
      } else {
        setLabel(null);
        el.dataset.state = "link";
      }
    };
    const leave = () => {
      visible = false;
      el.style.opacity = "0";
    };
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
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
        .cursor-inner{position:absolute;left:0;top:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:999px;background:var(--fg);display:grid;place-items:center;
          transition:width .35s var(--ease-out),height .35s var(--ease-out),margin .35s var(--ease-out),background .3s,border-radius .3s;mix-blend-mode:difference}
        .cursor[data-state=link] .cursor-inner{width:44px;height:44px;margin:-22px 0 0 -22px;background:var(--fg)}
        .cursor[data-state=text] .cursor-inner{width:2px;height:24px;margin:-12px 0 0 -1px;border-radius:1px}
        .cursor[data-state=label] .cursor-inner{width:88px;height:88px;margin:-44px 0 0 -44px;background:var(--lime);mix-blend-mode:normal}
        .cursor-inner span{font:600 11px/1 var(--ff-body);letter-spacing:.1em;text-transform:uppercase;color:#080808}
      `}</style>
    </div>
  );
}
