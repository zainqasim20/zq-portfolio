"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type S = { id: string; number: string; title: string; text: string; items: string[] };

const STAGE = ["bg-accent text-ink", "bg-surface-2 text-fg", "bg-[#0b0b0b] text-[#f2f2ee]", "bg-surface-2 text-fg"];
const STEP = 6000;

/**
 * Desktop: the four disciplines as a big numbered list on the left and one
 * large stage on the right showing the active discipline's real visual.
 * Hover/click/focus picks one; otherwise it advances every 6s with a progress
 * line. Phones: each discipline is a card with its visual on top.
 */
export default function DisciplineTabs({ services, visuals }: { services: S[]; visuals: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % services.length), STEP);
    return () => clearTimeout(t);
  }, [active, paused, seen, tick, services.length]);

  const pick = (i: number) => {
    setActive(i);
    setTick((t) => t + 1);
  };

  return (
    <div ref={root} className="mt-10 md:mt-14">
      {/* phones */}
      <ul className="grid gap-4 md:hidden">
        {services.map((s, i) => (
          <li key={s.id} className="overflow-hidden rounded-[28px] border border-line bg-surface">
            <div className={`relative h-[230px] overflow-hidden ${STAGE[i % 4]}`}>{visuals[i]}</div>
            <div className="p-6">
              <span className="font-[family-name:var(--ff-display)] text-sm font-semibold text-lime">{s.number}</span>
              <h3 className="mt-1 font-[family-name:var(--ff-display)] text-[1.7rem] font-semibold leading-[1.05]">{s.title}</h3>
              <p className="mt-3 text-fg-2">{s.text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {s.items.slice(0, 4).map((it) => (
                  <li key={it} className="rounded-full border border-line-strong px-2.5 py-1 text-[11px] font-semibold text-fg-2">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      {/* desktop */}
      <div className="hidden gap-8 md:grid md:grid-cols-[0.95fr_1.05fr] lg:gap-14" onMouseLeave={() => setPaused(false)}>
        <ul role="tablist" aria-label="Disciplines" className="flex flex-col">
          {services.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.id} className="border-t border-line last:border-b">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onMouseEnter={() => {
                    setPaused(true);
                    pick(i);
                  }}
                  onFocus={() => pick(i)}
                  onClick={() => pick(i)}
                  className="group relative w-full py-6 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className={`font-[family-name:var(--ff-display)] text-sm font-semibold transition-colors ${on ? "text-lime" : "text-fg-3"}`}>{s.number}</span>
                    <span className={`font-[family-name:var(--ff-display)] text-[clamp(1.8rem,3vw,3rem)] font-semibold leading-[1] tracking-[-0.02em] transition-colors duration-300 ${on ? "text-fg" : "text-fg-3 group-hover:text-fg-2"}`}>{s.title}</span>
                  </span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden pl-[calc(1.5rem+1.25rem)]">
                      <span className="block max-w-[46ch] pt-3 text-fg-2">{s.text}</span>
                      <span className="flex flex-wrap gap-1.5 pt-4">
                        {s.items.slice(0, 4).map((it) => (
                          <span key={it} className="rounded-full border border-line-strong px-2.5 py-1 text-[11px] font-semibold text-fg-2">
                            {it}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                  {/* progress line */}
                  <span aria-hidden className="absolute -top-px left-0 h-[2px] w-full overflow-hidden">
                    {on && <span key={`${active}-${tick}-${paused}`} className={`block h-full bg-accent ${paused ? "w-full" : "disc-progress"}`} />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div role="tabpanel" aria-label={services[active]?.title} className="sticky top-[calc(var(--header-h)+2rem)] h-[min(560px,70vh)] self-start overflow-hidden rounded-[32px] border border-line">
          {services.map((s, i) => (
            <div
              key={s.id}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${STAGE[i % 4]} ${i === active ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0"}`}
            >
              <span aria-hidden className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:16px_16px]" />
              <span className="absolute left-7 top-6 font-[family-name:var(--ff-display)] text-[5rem] font-semibold leading-none opacity-15">{s.number}</span>
              {visuals[i]}
            </div>
          ))}
        </div>
      </div>
      <style>{`.disc-progress{width:0;animation:disc-fill ${STEP}ms linear forwards}@keyframes disc-fill{to{width:100%}}`}</style>
    </div>
  );
}
