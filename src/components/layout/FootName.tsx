"use client";

import { useEffect, useRef } from "react";

/**
 * The giant centred name in the footer. It starts as an outline and fills
 * with lime, left to right, and the outline disappears where the lime is, as the visitor scrolls it into view
 * (and empties again on the way back up).
 */
export default function FootName() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const fill = el.querySelector<HTMLElement>(".foot-fill")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fill.style.setProperty("--p", "1");
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // 0 when the name's top enters at the bottom of the screen, 1 at the very end of the page
      const doc = document.documentElement.scrollHeight;
      const toEnd = doc - (r.top + scrollY);
      const left = doc - scrollY - innerHeight;
      const p = 1 - left / Math.max(1, toEnd);
      fill.style.setProperty("--p", String(Math.max(0, Math.min(1, p))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Measuring costs time on every scroll step, so only while the name is on screen.
    const stop = () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
    const io = new IntersectionObserver(([e]) => {
      stop();
      on();
      if (!e.isIntersecting) return;
      addEventListener("scroll", on, { passive: true });
      addEventListener("resize", on);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <p ref={ref} className="whitespace-nowrap pb-[0.06em] text-center font-[family-name:var(--ff-display)] text-[13.6vw] font-semibold leading-[0.9] tracking-[-0.03em]">
      <span className="foot-fill">
        <span>ZAIN QASIM</span>
        <span>ZAIN QASIM</span>
      </span>
      <span className="text-fg">.</span>
    </p>
  );
}
