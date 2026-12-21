"use client";

import { useState } from "react";

type Node = { id: string; label: string; x: number; y: number; kind: "io" | "core" | "agent" | "check" | "human"; text: string; tools: string[] };

const NODES: Node[] = [
  { id: "voice", label: "Voice input", x: 80, y: 260, kind: "io", text: "Work starts with a spoken brief. Windows voice typing or the agent's own voice mode turns it into a written task.", tools: ["Voice commands", "Prompt engineering"] },
  { id: "main", label: "Main agent", x: 270, y: 260, kind: "core", text: "The lead agent reads the project notes, plans the work, and splits it into tasks it hands to specialised sub-agents.", tools: ["Claude Code", "Custom agents"] },
  { id: "research", label: "Research", x: 500, y: 70, kind: "agent", text: "Gathers references, competitors and user insights, and summarises them so design decisions start from evidence.", tools: ["Claude", "ChatGPT"] },
  { id: "design", label: "Product design", x: 560, y: 165, kind: "agent", text: "Drafts flows, layouts and component variations for me to judge and refine in Figma.", tools: ["Claude", "Figma AI"] },
  { id: "dev", label: "Development", x: 580, y: 260, kind: "agent", text: "Writes and refactors front-end code, runs builds and fixes errors, in parallel with design.", tools: ["Claude Code", "Sub-agents"] },
  { id: "video", label: "Video production", x: 560, y: 355, kind: "agent", text: "Creates layered first drafts of edits and motion that I then refine by hand: easing, sound, captions, colour.", tools: ["AI video & image generation", "After Effects", "Premiere Pro", "CapCut"] },
  { id: "content", label: "Content", x: 500, y: 450, kind: "agent", text: "Drafts copy, captions and descriptions in the brand's voice.", tools: ["ChatGPT", "Claude"] },
  { id: "qa", label: "Quality checks", x: 780, y: 260, kind: "check", text: "Automated checks: builds, type checks, screenshots at different screen sizes, and accessibility basics.", tools: ["Multi-agent workflows", "Workflow automation"] },
  { id: "human", label: "Human review", x: 960, y: 260, kind: "human", text: "Nothing ships without me. I review every layer, make the creative calls and fix what the agents got wrong.", tools: ["Design judgement"] },
  { id: "ship", label: "Final delivery", x: 1130, y: 260, kind: "io", text: "The approved result goes live: a launched website, a shipped feature or a published video.", tools: ["Launch"] },
];

const EDGES: [string, string][] = [
  ["voice", "main"],
  ["main", "research"], ["main", "design"], ["main", "dev"], ["main", "video"], ["main", "content"],
  ["research", "qa"], ["design", "qa"], ["dev", "qa"], ["video", "qa"], ["content", "qa"],
  ["qa", "human"], ["human", "ship"],
];

const COLOR: Record<Node["kind"], string> = { io: "#f5f5f3", core: "#456bff", agent: "#6f8cff", check: "#a3a7af", human: "#9474ff" };

export default function AgentGraph() {
  const [active, setActive] = useState("main");
  const node = NODES.find((n) => n.id === active)!;
  const by = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const lit = new Set(EDGES.filter(([a, b]) => a === active || b === active).flat());

  return (
    <div className="grid-12 gap-y-10">
      <div className="col-span-12 lg:col-span-8">
        <div className="relative overflow-x-auto rounded-[14px] border border-line bg-bg-2" data-lenis-prevent>
          <svg viewBox="0 0 1210 520" className="block min-w-[760px]" role="img" aria-label="Diagram of the AI workflow, from voice input through agents, checks and human review to delivery">
            <defs>
              <linearGradient id="edge" x1="0" x2="1">
                <stop offset="0" stopColor="#456bff" stopOpacity=".2" />
                <stop offset="1" stopColor="#9474ff" stopOpacity=".7" />
              </linearGradient>
            </defs>
            {EDGES.map(([a, b]) => {
              const A = by[a], B = by[b];
              const mx = (A.x + B.x) / 2;
              const d = `M${A.x},${A.y} C${mx},${A.y} ${mx},${B.y} ${B.x},${B.y}`;
              const on = active === a || active === b;
              return (
                <g key={a + b}>
                  <path d={d} fill="none" stroke={on ? "url(#edge)" : "#2a2e36"} strokeWidth={on ? 2 : 1.2} className="transition-all duration-500" />
                  <circle r="3" fill={on ? "#9fb4ff" : "#4b5160"}>
                    <animateMotion dur={`${2.4 + (a.length % 3) * 0.6}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              );
            })}
            {NODES.map((n) => {
              const on = n.id === active;
              const near = lit.has(n.id);
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x},${n.y})`}
                  className="cursor-pointer outline-none"
                  tabIndex={0}
                  role="button"
                  aria-pressed={on}
                  aria-label={n.label}
                  onClick={() => setActive(n.id)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(n.id))}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(n.id)}
                >
                  <circle r={on ? 30 : 24} fill="#0c0d10" stroke={COLOR[n.kind]} strokeOpacity={on || near ? 1 : 0.35} strokeWidth={on ? 2 : 1.2} className="transition-all duration-300" />
                  {on && <circle r="40" fill="none" stroke={COLOR[n.kind]} strokeOpacity=".25"><animate attributeName="r" values="32;46;32" dur="2.4s" repeatCount="indefinite" /></circle>}
                  <circle r="5" fill={COLOR[n.kind]} />
                  <text y={n.y > 400 ? 52 : n.y < 100 ? -40 : 52} textAnchor="middle" fill={on ? "#f5f5f3" : "#a3a7af"} fontSize="15" fontFamily="var(--font-geist-sans)" fontWeight={on ? 600 : 400}>
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="t-label mt-3 text-fg-3">Illustrative diagram · Select a step to learn more</p>
      </div>

      <div className="col-span-12 lg:col-span-4" aria-live="polite">
        <div className="sticky top-[calc(var(--header-h)+24px)] rounded-[14px] border border-line p-7">
          <p className="t-label" style={{ color: COLOR[node.kind] }}>
            {node.kind === "human" ? "You are here: the human" : node.kind === "agent" ? "Sub-agent" : node.kind === "core" ? "Orchestrator" : node.kind === "check" ? "Automated check" : "Input / output"}
          </p>
          <h3 className="t-h2 mt-3">{node.label}</h3>
          <p className="mt-4 text-fg-2">{node.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {node.tools.map((t) => (
              <li key={t} className="rounded-full bg-surface px-3 py-1.5 text-sm text-fg-2">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Steps">
            {NODES.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setActive(n.id)}
                aria-pressed={n.id === active}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${n.id === active ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:text-fg"}`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
