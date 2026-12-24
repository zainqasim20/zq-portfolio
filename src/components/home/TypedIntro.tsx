"use client";

import { useEffect, useState } from "react";

/**
 * An intro sentence that types itself inside a Figma-style text selection box
 * (handles on the corners, a "Zain · typing" cursor tag). Screen readers get
 * the full sentence at once.
 */
export default function TypedIntro({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(text.length);
    let i = 0;
    const start = setTimeout(function step() {
      i = Math.min(text.length, i + 1);
      setN(i);
      if (i < text.length) timer = setTimeout(step, 22 + Math.random() * 40);
    }, 900);
    let timer: ReturnType<typeof setTimeout> = start;
    return () => clearTimeout(timer);
  }, [text]);
  const done = n >= text.length;

  return (
    <div className="relative">
      <p className="sr-only">{text}</p>
      <div aria-hidden className="relative rounded-[2px] border border-[#ff7ab6] px-3 py-2.5">
        {[["-left-1 -top-1"], ["-right-1 -top-1"], ["-left-1 -bottom-1"], ["-right-1 -bottom-1"]].map(([c]) => (
          <span key={c} className={`absolute h-2 w-2 border border-[#ff7ab6] bg-bg ${c}`} />
        ))}
        <span className="absolute -top-6 left-0 rounded-[4px] bg-[#ff7ab6] px-1.5 py-0.5 text-[10px] font-bold text-ink">Zain · {done ? "editing" : "typing"}</span>
        <p className="min-h-[3lh] text-[clamp(0.95rem,1.15vw,1.1rem)] leading-relaxed text-fg">
          {text.slice(0, n)}
          <span className={`ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-[#ff7ab6] ${done ? "[animation:blink_1s_steps(2)_infinite]" : ""}`} />
        </p>
        <span className="absolute -bottom-6 right-2 rounded-[4px] bg-[#b69cff] px-1.5 py-0.5 text-[10px] font-bold text-ink">Satoshi · 18</span>
      </div>
    </div>
  );
}
