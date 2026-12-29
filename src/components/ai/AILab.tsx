import SectionHead from "@/components/SectionHead";
import AgentGraph from "./AgentGraph";

const PRINCIPLES = [
  { t: "Agents draft, I decide", d: "AI produces first drafts in parallel. Every creative and technical decision is still mine." },
  { t: "Voice first", d: "I direct agents by speaking, with minimal mouse use. It keeps me thinking about the problem, not the tools." },
  { t: "Parallel, not sequential", d: "Research, design, code, video and copy run at the same time, so one person can carry several client projects." },
  { t: "Checks before people", d: "Builds, screenshots and basic accessibility checks run automatically before anything reaches a human." },
];

const STACK = ["Claude", "Claude Code", "ChatGPT", "OpenAI", "Custom AI agents", "AI sub-agents", "Multi-agent workflows", "Voice commands", "AI-assisted product design", "AI video production", "Workflow automation"];

/** AI Lab: how the agents work together. Sits above the videos on the Motion page (Zain, 2026-12-28). */
export default function AILab() {
  return (
    <section id="ai-lab" className="wrap scroll-mt-[var(--header-h)] py-10 md:py-20">
      <SectionHead
        index="01"
        label="AI Lab"
        lines={["One creative mind.", <span key="b" className="serif">Multiple AI agents.</span>]}
        aside={
          <a href="#videos" className="link-u text-fg">
            Go straight to the videos ↓
          </a>
        }
      />
      <p className="t-lead mt-4 max-w-[62ch] md:mt-6 text-fg-2" data-reveal>
        I work AI-first: custom Claude and OpenAI agents run research, design, code, video and content tasks in parallel, and I review everything before it ships. My CV puts it at roughly 10× faster than my old manual
        workflow.
      </p>

      <div className="mt-6 md:mt-14">
        <AgentGraph />
      </div>

      {/* Stairs: each card stops a step lower than the last one and the next slides over it (Zain wanted these back, 2026-12-29) */}
      <ol className="mt-8 md:mt-20 [--step:40px] [--gap:12px] md:[--gap:24px] md:[--step:62px]">
        {PRINCIPLES.map((p, i) => {
          const last = i === PRINCIPLES.length - 1;
          return (
            <li key={p.t} className="sticky" // the margin lets all steps leave the screen together, as one finished staircase
              style={{ top: `calc(var(--header-h) + 14px + ${i} * var(--step))`, marginBottom: `calc(var(--gap) + ${PRINCIPLES.length - 1 - i} * var(--step))` }}>
              <div
                className={`relative flex min-h-[196px] flex-col justify-between gap-3 md:gap-8 overflow-hidden rounded-[28px] border p-2 shadow-[0_-22px_50px_-20px_rgba(0,0,0,0.9)] md:min-h-[330px] md:p-4 ${last ? "border-accent bg-accent text-ink" : "border-line-strong"}`}
                style={last ? undefined : { background: ["#0e0e0e", "#151515", "#1c1c1c"][i] }}
              >
                <span aria-hidden className={`pointer-events-none absolute -bottom-[0.16em] right-4 font-[family-name:var(--ff-display)] text-[clamp(9rem,20vw,17rem)] font-bold leading-none ${last ? "text-ink/10" : "text-white/[0.05]"}`}>
                  {i + 1}
                </span>
                <span className={`inline-flex h-8 w-fit items-center rounded-full px-4 font-[family-name:var(--ff-display)] text-sm font-semibold md:h-10 ${last ? "bg-ink text-accent" : "bg-accent text-ink"}`}>
                  Rule {i + 1}
                </span>
                <div className="relative grid gap-2 p-3 md:gap-4 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-10 md:p-6">
                  <h3 className="font-[family-name:var(--ff-display)] text-[clamp(1.6rem,4.4vw,4rem)] font-semibold leading-[1] tracking-[-0.02em]">{p.t}</h3>
                  <p className={`t-lead max-md:text-[1rem] max-md:leading-snug ${last ? "text-ink/80" : "text-fg-2"}`}>{p.d}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <h3 className="t-label mt-6 text-fg-3 md:mt-10">What I use</h3>
      <ul className="mt-3 flex flex-wrap gap-1.5 md:mt-4 md:gap-2">
        {STACK.map((s) => (
          <li key={s} className="rounded-full border border-line-strong px-3 py-1.5 text-[0.82rem] font-semibold md:px-4 md:py-2 md:text-base">
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[70ch] text-sm text-fg-3">Private prompts, client data and API keys stay private. This shows the method, not anyone&apos;s confidential work.</p>
    </section>
  );
}
