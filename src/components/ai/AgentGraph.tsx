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

const COLOR: Record<Node["kind"], string> = { io: "#edede8", core: "#c8ff3d", agent: "#c8ff3d", check: "#a3a39d", human: "#edede8" };

/** Phones: the same map standing upright, so all of it fits without sideways scrolling. */
const UP: Record<string, [number, number]> = { voice: [195, 32], main: [195, 122], research: [39, 238], design: [117, 238], dev: [195, 238], video: [273, 238], content: [351, 238], qa: [70, 378], human: [195, 378], ship: [320, 378] };
const SHORT: Record<string, string> = { design: "Design", dev: "Code", video: "Video" };

function Map({ up = false, active, pick, className }: { up?: boolean; active: string; pick: (id: string) => void; className: string }) {
  const nodes = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const at = (id: string): [number, number] => (up ? UP[id] : [nodes[id].x, nodes[id].y]);
  const lit = new Set(EDGES.filter(([a, b]) => a === active || b === active).flat());
  const edge = up ? "edge-up" : "edge";
  const k = up ? 0.68 : 1;
  return (
          <svg viewBox={up ? "0 0 390 428" : "0 0 1210 520"} className={className} role="img" aria-label="Diagram of the AI workflow, from voice input through agents, checks and human review to delivery">
            <defs>
              {/* userSpaceOnUse: a box-relative gradient does not paint on perfectly straight lines */}
              <linearGradient id={edge} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={up ? 0 : 1210} y2={up ? 452 : 0}>
                <stop offset="0" stopColor="#c8ff3d" stopOpacity=".55" />
                <stop offset="1" stopColor="#c8ff3d" stopOpacity=".95" />
              </linearGradient>
            </defs>
            {EDGES.map(([a, b]) => {
              const [ax, ay] = at(a), [bx, by] = at(b);
              const mx = (ax + bx) / 2, my = (ay + by) / 2;
              const d = up && ay !== by ? `M${ax},${ay} C${ax},${my} ${bx},${my} ${bx},${by}` : `M${ax},${ay} C${mx},${ay} ${mx},${by} ${bx},${by}`;
              const on = active === a || active === b;
              return (
                <g key={a + b}>
                  <path d={d} fill="none" stroke={on ? `url(#${edge})` : "#2a2e36"} strokeWidth={on ? 2 : 1.2} className="transition-all duration-500" />
                  <circle r="3" fill={on ? "#c8ff3d" : "#4b5160"}>
                    <animateMotion dur={`${2.4 + (a.length % 3) * 0.6}s`} repeatCount="indefinite" path={d} />
                  </circle>
                </g>
              );
            })}
            {NODES.map((n) => {
              const on = n.id === active;
              const near = lit.has(n.id);
              const [x, y] = at(n.id);
              const beside = up && (n.id === "voice" || n.id === "main"); // a line leaves downwards there
              return (
                <g
                  key={n.id}
                  transform={`translate(${x},${y})`}
                  className="cursor-pointer outline-none"
                  tabIndex={0}
                  role="button"
                  aria-pressed={on}
                  aria-label={n.label}
                  onClick={() => pick(n.id)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick(n.id))}
                  onPointerEnter={(e) => e.pointerType === "mouse" && pick(n.id)}
                >
                  {/* fixed hover area; nothing that grows or pulses may catch the pointer */}
                  <circle r={up ? 36 : 40} fill="transparent" />
                  <g className="pointer-events-none">
                  <circle r={(on ? 30 : 24) * k} fill="#0f0f0f" stroke={COLOR[n.kind]} strokeOpacity={on || near ? 1 : 0.35} strokeWidth={on ? 2 : 1.2} className="transition-all duration-300" />
                  {on && <circle r={40 * k} fill="none" stroke={COLOR[n.kind]} strokeOpacity=".25"><animate attributeName="r" values={up ? "23;28;23" : "34;42;34"} dur="2.4s" repeatCount="indefinite" /></circle>}
                  <circle r="5" fill={COLOR[n.kind]} />
                  <text x={beside ? 28 : 0} y={beside ? 4 : up ? 35 : n.y > 400 ? 52 : n.y < 100 ? -40 : 52} textAnchor={beside ? "start" : "middle"} fill={on ? "#f4f1ea" : "#aeacb6"} fontSize={up ? 12.5 : 15} fontFamily="var(--ff-body)" fontWeight={on ? 600 : 400}>
                    {(up && SHORT[n.id]) || n.label}
                  </text>
                  </g>
                </g>
              );
            })}
          </svg>
  );
}

export default function AgentGraph() {
  const [active, setActive] = useState("main");

  return (
    <div className="grid-12 gap-y-4 md:gap-y-10">
      <div className="col-span-12 lg:col-span-8">
        {/* no data-lenis-prevent here: it made page scrolling jerky over the diagram */}
        <div className="relative overflow-x-auto rounded-[14px] border border-line bg-bg-2 lg:overflow-hidden">
          <Map className="hidden min-w-[760px] md:block" active={active} pick={setActive} />
          <Map up className="block w-full md:hidden" active={active} pick={setActive} />
        </div>
        <p className="t-label mt-3 text-fg-3 max-md:hidden">Illustrative diagram · Select a step to learn more</p>
      </div>

      <div className="col-span-12 lg:col-span-4" aria-live="polite">
        <div className="sticky top-[calc(var(--header-h)+24px)] rounded-[14px] border border-line p-5 md:p-7">
          {/* All texts share one grid cell, so the card is always as tall as the longest and never jumps. */}
          <div className="grid">
            {NODES.map((n) => (
              <div key={n.id} className={`col-start-1 row-start-1 transition-opacity duration-300 ${n.id === active ? "" : "invisible opacity-0"}`}>
                <p className="t-label" style={{ color: COLOR[n.kind] }}>
                  {n.kind === "human" ? "You are here: the human" : n.kind === "agent" ? "Sub-agent" : n.kind === "core" ? "Orchestrator" : n.kind === "check" ? "Automated check" : "Input / output"}
                </p>
                <h3 className="t-h2 mt-2 md:mt-3">{n.label}</h3>
                <p className="mt-2.5 text-fg-2 md:mt-4">{n.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2 md:mt-6">
                  {n.tools.map((t) => (
                    <li key={t} className="rounded-full bg-surface px-3 py-1.5 text-sm text-fg-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 hidden flex-wrap gap-2 md:flex" role="group" aria-label="Steps">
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
