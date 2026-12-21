"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A device screen that the visitor can scroll ONLY after choosing to.
 * Until then the page scrolls normally over it (no accidental trapping on
 * phones). "Scroll this site" turns it on; "Done", Escape or a tap outside
 * turns it off and returns the screen to the top.
 */
export default function ScrollScreen({ label, className = "", compact = false, children }: { label: string; className?: string; compact?: boolean; children: ReactNode }) {
  const [active, setActive] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const off = (e: Event) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) stop();
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && stop();
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", key);
    };
  }, [active]);

  function stop() {
    setActive(false);
    box.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pill = compact ? "px-2.5 py-1.5 text-[10px]" : "px-4 py-2 text-xs @max-[34rem]:px-2.5 @max-[34rem]:py-1 @max-[34rem]:text-[9px]";

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <div
        ref={box}
        className={`screen-scroll absolute inset-0 ${active ? "overflow-y-auto" : "overflow-hidden"}`}
        {...(active ? { "data-lenis-prevent": true } : {})}
        tabIndex={active ? 0 : -1}
        aria-label={active ? `${label}. Scrolling inside the screen.` : undefined}
      >
        {children}
      </div>
      {!active ? (
        <button
          type="button"
          onClick={() => setActive(true)}
          className={`absolute bottom-[6%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-black/80 font-semibold text-white shadow-lg ring-1 ring-white/15 backdrop-blur transition-transform duration-300 hover:scale-105 ${pill}`}
          aria-label={`Scroll inside the ${label}`}
        >
          <svg viewBox="0 0 12 16" className="h-[1.2em] w-auto fill-none stroke-current" strokeWidth="1.6" aria-hidden>
            <rect x="1" y="1" width="10" height="14" rx="5" />
            <path d="M6 4v3" className="animate-bounce" />
          </svg>
          <span className="@max-[11rem]:sr-only">Scroll this site</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={stop}
          className={`absolute right-[4%] top-[3%] z-10 rounded-full bg-lime font-semibold text-ink shadow-lg ${pill}`}
        >
          Done
        </button>
      )}
    </div>
  );
}
