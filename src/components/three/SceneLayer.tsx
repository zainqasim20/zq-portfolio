"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { sceneStore } from "./sceneStore";

const ZQScene = dynamic(() => import("./ZQScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Fixed WebGL layer for the homepage. Sections opt in with data-scene="n"
 * (state 0..5) and data-scene-hide (fade the sculpture out under content
 * that needs the full width). The 3D only loads after the page is idle, and
 * never on devices without WebGL or for reduced-motion users past the hero.
 */
export default function SceneLayer() {
  const wrap = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    // Phones, tablets and low-memory devices get the animated SVG monogram
    // instead: the 3D is a desktop enhancement, not a requirement.
    const nav = navigator as Navigator & { deviceMemory?: number };
    const capable =
      window.innerWidth >= 900 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      (nav.deviceMemory ?? 8) >= 4 &&
      (navigator.hardwareConcurrency ?? 8) >= 4;
    if (!capable || !hasWebGL()) {
      document.documentElement.dataset.webgl = "off";
      return;
    }
    // Start after the page has settled, or sooner on the first interaction.
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      setLoad(true);
    };
    const w = window as Window & typeof globalThis;
    const idle = typeof w.requestIdleCallback === "function";
    let id = 0;
    const schedule = () => {
      // Fallback for visitors who just watch: load after the page has been quiet a while.
      id = w.setTimeout(() => (idle ? w.requestIdleCallback(start, { timeout: 2000 }) : start()), 6000);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    window.addEventListener("pointermove", start, { once: true, passive: true });
    window.addEventListener("wheel", start, { once: true, passive: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      w.clearTimeout(id);
      window.removeEventListener("load", schedule);
      window.removeEventListener("pointermove", start);
      window.removeEventListener("wheel", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  // Scroll → scene state.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let marks: { top: number; bottom: number; state: number; hide: boolean; side: number }[] = [];
    const measure = () => {
      const y = window.scrollY;
      marks = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => {
        const r = el.getBoundingClientRect();
        return {
          top: r.top + y,
          bottom: r.bottom + y,
          state: Number(el.dataset.scene),
          hide: el.hasAttribute("data-scene-hide"),
          side: Number(el.dataset.sceneSide ?? 1),
        };
      });
    };
    const update = () => {
      if (!marks.length) return;
      const mobile = window.innerWidth < 768;
      sceneStore.mobile = mobile;
      const c = window.scrollY + window.innerHeight * 0.5;
      let idx = marks.findIndex((m) => c >= m.top && c < m.bottom);
      if (idx < 0) idx = c < marks[0].top ? 0 : marks.length - 1;
      const m = marks[idx];
      const next = marks[idx + 1];
      // Blend toward the next section's state across the second half of this one.
      const mid = (m.top + m.bottom) / 2;
      const t = next ? Math.max(0, Math.min(1, (c - mid) / (m.bottom - mid))) : 0;
      let p = next ? m.state + (next.state - m.state) * t : m.state;
      let visible = m.hide ? 0 : 1;
      if (next && next.hide && t > 0.6) visible = 0;
      // Past the last section (footer): fade out.
      const last = marks[marks.length - 1];
      if (c > last.bottom - window.innerHeight * 0.15) visible = 0;
      if (mobile || reduced) {
        // Mobile & reduced motion: the sculpture belongs to the hero only.
        visible = idx === 0 && t < 0.5 ? 1 : 0;
        p = 0;
      }
      sceneStore.p = p;
      sceneStore.visible = visible;
      sceneStore.side = m.side;
    };
    measure();
    update();
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sceneStore.px = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStore.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("pointermove", onPointer);
      sceneStore.p = 0;
      sceneStore.visible = 1;
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0 }}
      data-scene-layer
    >
      {load && (
        <ZQScene
          wrap={wrap}
          onReady={() => {
            sceneStore.ready = true;
            document.documentElement.dataset.webgl = "on";
          }}
        />
      )}
    </div>
  );
}
