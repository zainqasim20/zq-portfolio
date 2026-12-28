"use client";

import { useEffect, useRef } from "react";

/**
 * Timeline list whose rail fills with lime as the visitor scrolls down and
 * empties again on the way up. Sets --p (0 to 1) on the rail and data-on on
 * every item the fill has reached; looks are in globals.css (.journey).
 */
export default function ScrollFill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const items = [...el.children].filter((c): c is HTMLElement => !!c.querySelector(".journey-dot"));
    const bar = el.querySelector<HTMLElement>(".journey-rail")!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = innerHeight * 0.62; // the fill follows this height on screen
      const rail = bar.getBoundingClientRect();
      bar.style.setProperty("--p", String(Math.max(0, Math.min(1, (line - rail.top) / rail.height))));
      for (const li of items) li.toggleAttribute("data-on", li.querySelector(".journey-dot")!.getBoundingClientRect().top < line);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <ol ref={ref} className={`journey ${className}`}>
      {children}
    </ol>
  );
}
