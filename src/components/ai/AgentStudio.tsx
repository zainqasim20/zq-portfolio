"use client";

import { useEffect, useRef, useState } from "react";
import Avatar from "@/components/Avatar";
import ToolLogo from "@/components/about/ToolLogo";

/**
 * How a job runs, played like a short film: brief → five agents at once →
 * checks → Zain decides → live. Replaces the node diagram (Zain, 2026-12-30:
 * "cute but not appealing"). `step` counts up while it is on screen; a step can
 * also be picked. Without JS or with reduced motion everything shows finished.
 */
const STEPS = [
  { t: "Brief", ms: 2800, d: "I say out loud what I need. It becomes a written brief." },
  { t: "Split", ms: 2200, d: "The main agent reads the brief and splits it into five jobs." },
  { t: "Create", ms: 4200, d: "Five agents work at the same time, not one after another." },
  { t: "Check", ms: 2600, d: "Builds, screens and accessibility are checked automatically." },
  { t: "Decide", ms: 2800, d: "I go through every piece, fix what is wrong and make the call." },
  { t: "Live", ms: 3600, d: "Only then it goes live: a website, a feature or a video." },
];
const AGENTS = [
  { t: "Research", d: "References and rivals", tool: "ChatGPT", s: 1.7 },
  { t: "Design", d: "Flows, layouts, variations", tool: "Figma", s: 2.6 },
  { t: "Code", d: "Front end, builds, fixes", tool: "Claude Code", s: 3.3 },
  { t: "Video", d: "First cut and motion", tool: "After Effects", s: 3.0 },
  { t: "Content", d: "Copy and captions", tool: "Claude", s: 2.1 },
];
const LAST = STEPS.length - 1;

function Tick() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="ag-tick h-5 w-5 shrink-0 fill-accent">
      <path fillRule="evenodd" d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5.200 7.400-6.300 6.700-4-3.900 1.400-1.500 2.600 2.500 4.800-5.200z" />
    </svg>
  );
}

/** Five lines that fan out from (or into) the middle column. */
function Lines({ on, flip = false }: { on: boolean; flip?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={`ag-lines hidden h-full w-full lg:block ${flip ? "-scale-x-100" : ""}`} data-on={on || undefined}>
      {[10, 30, 50, 70, 90].map((y) => (
        <path key={y} d={`M0 50 C55 50 45 ${y} 100 ${y}`} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

export default function AgentStudio({ portrait }: { portrait: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(LAST);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false); // a visitor picked this step: stay a little longer

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && first) {
          first = false;
          setStep(0);
        }
        setSeen(e.isIntersecting);
      },
      { threshold: 0.25 },
    );
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => {
      setHeld(false);
      setStep((s) => (s + 1) % STEPS.length);
    }, held ? 8000 : STEPS[step].ms);
    return () => clearTimeout(t);
  }, [seen, step, held]);

  /** Look of a part: waiting, working now, or done. */
  const at = (k: number) => (step === k ? "now" : step > k ? "done" : "wait");

  return (
    <div ref={root}>
      <div className="relative overflow-hidden rounded-[24px] border border-line bg-bg-2 p-3 md:rounded-[32px] md:p-8" data-seen={seen || undefined}>
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#242424_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="ag relative grid grid-cols-[minmax(0,1fr)] gap-2.5 lg:grid-cols-[1fr_72px_1.2fr_72px_1fr] lg:gap-0" role="img" aria-label="How a job runs: a spoken brief goes to the main agent, five agents work at the same time, checks run, Zain decides and the result goes live">
          {/* in */}
          <div className="grid gap-2.5 lg:content-center lg:gap-5">
            <div className="ag-card p-4 md:p-6" data-s={at(0)}>
              <p className="ag-label">Voice brief</p>
              <div className="ag-wave my-3 flex h-8 items-center gap-[3px] md:my-5 md:h-12 md:gap-1">
                {Array.from({ length: 26 }, (_, i) => (
                  <span key={i} style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${-(i % 7) * 0.13}s` }} />
                ))}
              </div>
              <p className="font-medium leading-snug text-fg max-md:text-[0.95rem] md:text-lg">“Design and build a landing page, then make its launch video.”</p>
            </div>
            <div className="ag-card flex items-center gap-3.5 p-3.5 md:p-5" data-s={at(1)}>
              <ToolLogo name="Claude" tile size={38} />
              <div>
                <p className="ag-title">Main agent</p>
                <p className="text-sm text-fg-2">Splits it into five jobs</p>
              </div>
            </div>
          </div>
          <Lines on={step === 1 || step === 2} />
          {/* five at once */}
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-2 md:gap-3">
            {AGENTS.map((a, i) => (
              <li key={a.t} className="ag-card flex items-center gap-3 px-3 py-2.5 md:gap-4 md:p-4" data-s={at(2)} style={{ transitionDelay: step === 2 ? `${i * 70}ms` : undefined }}>
                <ToolLogo name={a.tool} tile size={32} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="ag-title shrink-0">{a.t}</span>
                    <span className="truncate text-[0.78rem] text-fg-2 md:text-sm">{a.d}</span>
                  </p>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
                    <span className="ag-bar block h-full rounded-full bg-accent" style={{ transitionDuration: step === 2 ? `${a.s}s` : "0.3s" }} />
                  </span>
                </div>
                <Tick />
              </li>
            ))}
          </ul>
          <Lines on={step === 3} flip />
          {/* out */}
          <div className="grid gap-2.5 lg:content-center lg:gap-5">
            <div className="ag-card p-3.5 md:p-5" data-s={at(3)}>
              <p className="ag-label">Automatic checks</p>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium md:mt-4 lg:flex-col">
                {["Build", "Screens", "Accessibility"].map((c) => (
                  <li key={c} className="flex items-center gap-2"><Tick />{c}</li>
                ))}
              </ul>
            </div>
            <div className="ag-card flex items-center gap-3.5 p-3.5 md:p-5" data-s={at(4)}>
              <Avatar src={portrait} name="" size={64} />
              <div>
                <p className="ag-title">Zain decides</p>
                <p className="text-sm text-fg-2">Nothing ships without me</p>
              </div>
              <span className="ag-stamp ml-auto rounded-lg bg-accent px-2.5 py-1 font-[family-name:var(--ff-display)] text-sm font-bold text-ink lg:absolute lg:-top-4 lg:right-3">Approved</span>
            </div>
            <div className="ag-card ag-live flex items-center justify-center gap-3 p-3.5 font-[family-name:var(--ff-display)] text-xl font-semibold md:p-5 md:text-2xl" data-s={at(5)}>
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-current" /> It&apos;s live
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-1 md:mt-5 md:gap-2" role="group" aria-label="Steps">
        {STEPS.map((s, i) => (
          <button key={s.t} type="button" aria-pressed={i === step} onClick={() => { setStep(i); setHeld(true); }}
            className={`flex min-h-12 flex-col justify-center rounded-[12px] px-1 text-center font-[family-name:var(--ff-display)] font-semibold leading-tight transition-colors duration-300 md:min-h-14 md:flex-row md:items-center md:gap-2 md:rounded-full md:text-lg ${i === step ? "bg-accent text-ink" : "bg-white/[0.05] text-fg-2 hover:text-fg"}`}>
            <span className="text-[0.68rem] opacity-60 md:text-sm">0{i + 1}</span>
            <span className="text-[0.8rem] md:text-lg">{s.t}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 md:mt-5">
        <p className="t-lead min-h-[2.6em] text-fg max-md:text-[1rem] md:min-h-0">{STEPS[step].d}</p>
        <p className="text-sm text-fg-3">Example job. Client work and private data are never shown.</p>
      </div>
    </div>
  );
}
