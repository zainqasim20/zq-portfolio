"use client";

import { useEffect, useRef, useState } from "react";

const HOLD = 3800; // ms a finished sentence stays readable
const SELECT = 650; // ms it stands selected before it is replaced

/**
 * Sentences that type themselves inside a Figma-style text selection box
 * (handles on the corners, a "Zain · typing" cursor tag). A finished sentence
 * stays, gets selected like text in an editor, and the next one is typed, so
 * the box is alive whenever a visitor looks at it. Stops off screen. Screen
 * readers get everything at once; reduced motion shows the first sentence.
 */
export default function TypedIntro({ lines }: { lines: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [{ line, n, picked }, setAt] = useState({ line: 0, n: 0, picked: false });

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAt({ line: 0, n: lines[0].length, picked: false });
    let l = 0;
    let i = 0;
    let state: "type" | "hold" | "picked" = "type";
    let timer = 0;
    const step = () => {
      if (state === "type") {
        i++;
        if (i >= lines[l].length) state = "hold";
        setAt({ line: l, n: i, picked: false });
        timer = window.setTimeout(step, state === "hold" ? HOLD : 22 + Math.random() * 40);
      } else if (state === "hold") {
        state = "picked";
        setAt({ line: l, n: i, picked: true });
        timer = window.setTimeout(step, SELECT);
      } else {
        l = (l + 1) % lines.length;
        i = 0;
        state = "type";
        step();
      }
    };
    let first = true;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(step, first ? 900 : 300);
      first = false;
    });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [lines]);

  const text = lines[line];
  const done = n >= text.length;

  return (
    <div ref={root} className="relative">
      <p className="sr-only">{lines.join(" ")}</p>
      <div aria-hidden className="relative rounded-[2px] border border-[#ff7ab6] px-3 py-2.5">
        {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((c) => (
          <span key={c} className={`absolute h-2 w-2 border border-[#ff7ab6] transition-colors duration-200 ${picked ? "bg-[#ff7ab6]" : "bg-bg"} ${c}`} />
        ))}
        <span className="absolute -top-6 left-0 rounded-[4px] bg-[#ff7ab6] px-1.5 py-0.5 text-[10px] font-bold text-ink">Zain · {picked ? "editing" : done ? "reading" : "typing"}</span>
        {/* every sentence lies invisibly in the same cell, so the box always fits the longest one and nothing below it moves */}
        <div className="grid text-[clamp(0.9rem,1.15vw,1.1rem)] leading-snug md:leading-relaxed text-fg">
          {lines.map((t) => (
            <p key={t} className="invisible col-start-1 row-start-1">{t}</p>
          ))}
          <p className="col-start-1 row-start-1">
            <span className={`box-decoration-clone transition-colors duration-200 ${picked ? "bg-[#ff7ab6] text-ink" : ""}`}>{text.slice(0, n)}</span>
            {/* takes no width, so it can never push the box one line taller */}
            {!picked && <span className="relative"><span className={`absolute left-0.5 top-[0.1em] h-[1.1em] w-[2px] bg-[#ff7ab6] ${done ? "[animation:blink_1s_steps(2)_infinite]" : ""}`} /></span>}
          </p>
        </div>
        <span className="absolute -bottom-6 right-20 md:right-2 rounded-[4px] bg-[#b69cff] px-1.5 py-0.5 text-[10px] font-bold text-ink">Satoshi · 18</span>
      </div>
    </div>
  );
}
