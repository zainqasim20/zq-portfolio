"use client";

import { useEffect, useRef, type ReactNode } from "react";

const GLYPHS = "abcdeghknopqrsuvxyz";
/** Scroll distances, in stage heights: hold the projects, then close over them. */
const HOLD = 0.4;
const CLOSE = 0.55;
/** Length of the opening (title, strips, title out). Matches .reel in globals.css. */
const LOAD_MS = 3300;

/**
 * Drives the home projects section (SelectedWork.tsx). Page scroll stays
 * native: the stage is only `position: sticky`.
 *  - data-load: idle → run (once, when it reaches the screen) → done
 *  - --close (on the halves): 0..1, how far the top and bottom halves have closed over the projects
 *  - data-closed: the letters of [data-letter] shuffle into the words
 * Without JS or with reduced motion the CSS shows a plain, static section.
 */
export default function ReelStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = sec.querySelector<HTMLElement>(".reel-stage")!;
    const letters = [...sec.querySelectorAll<HTMLElement>("[data-letter]")];
    const halves = sec.querySelectorAll<HTMLElement>(".reel-half");
    let last = -1;
    let loadTimer = 0;
    let shuffle = 0;

    // The rows of the closing halves are off screen, so lazy loading would show them blank.
    // Speed: the second round of each endless row is copied here instead of being sent with
    // the page, and the pictures load one after another, never all during the opening.
    let warming = 0;
    const warm = () => {
      if (warming) return;
      sec.querySelectorAll<HTMLElement>(".reel-row:not([data-doubled])").forEach((row) => {
        row.dataset.doubled = "";
        row.append(...[...row.children].map((el) => el.cloneNode(true)));
      });
      const imgs = [...sec.querySelectorAll<HTMLImageElement>(".reel-row img")];
      warming = window.setInterval(() => {
        const img = imgs.shift();
        if (img) img.loading = "eager";
        else clearInterval(warming);
      }, 60);
    };
    const finish = () => {
      if (sec.dataset.load === "done") return;
      warm();
      clearTimeout(loadTimer);
      sec.dataset.load = "done";
    };
    const open = () => {
      sec.dataset.closed = "true";
      let t = 0;
      shuffle = window.setInterval(() => {
        t++;
        letters.forEach((el, i) => {
          const age = t - i * 1.5;
          if (age < 0) return;
          el.dataset.on = "";
          if (age < 7) el.dataset.g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          else delete el.dataset.g;
        });
        if (t > letters.length * 1.5 + 8) clearInterval(shuffle);
      }, 45);
    };
    const reset = () => {
      clearInterval(shuffle);
      delete sec.dataset.closed;
      letters.forEach((el) => {
        delete el.dataset.on;
        delete el.dataset.g;
      });
    };

    const update = () => {
      const top = sec.getBoundingClientRect().top;
      const h = stage.offsetHeight;
      const c = Math.min(1, Math.max(0, (-top - HOLD * h) / (CLOSE * h)));
      if (c !== last) halves.forEach((el) => el.style.setProperty("--close", c.toFixed(4)));
      last = c;
      if (c > 0) finish();
      else if (sec.dataset.load === "idle" && top < h * 0.35) {
        sec.dataset.load = "run";
        warm();
        loadTimer = window.setTimeout(finish, LOAD_MS);
      }
      if (c > 0.97 && !sec.dataset.closed) open();
      else if (c < 0.6 && sec.dataset.closed) reset();
    };

    // Keyboard: bring whatever is focused out from behind the closed halves.
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!el.matches(":focus-visible")) return;
      const h = stage.offsetHeight;
      const y = sec.getBoundingClientRect().top + window.scrollY + (el.closest(".reel-end") ? (HOLD + CLOSE + 0.1) * h : 0);
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    sec.addEventListener("focusin", onFocus);
    return () => {
      clearTimeout(loadTimer);
      clearInterval(warming);
      clearInterval(shuffle);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      sec.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <section ref={ref} className="reel" data-load="idle" aria-labelledby="work-title">
      <div className="reel-stage">{children}</div>
    </section>
  );
}
