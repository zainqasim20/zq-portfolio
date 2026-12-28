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
    <section id="ai-lab" className="wrap scroll-mt-[var(--header-h)] py-14 md:py-20">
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
      <p className="t-lead mt-6 max-w-[62ch] text-fg-2" data-reveal>
        I work AI-first: custom Claude and OpenAI agents run research, design, code, video and content tasks in parallel, and I review everything before it ships. My CV puts it at roughly 10× faster than my old manual
        workflow.
      </p>

      <div className="mt-10 md:mt-14">
        <AgentGraph />
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {PRINCIPLES.map((p, i) => (
          <li key={p.t} className="rounded-[28px] border border-line bg-surface p-7" data-reveal style={{ ["--d" as string]: i * 70 }}>
            <h3 className="t-h3">{p.t}</h3>
            <p className="mt-3 leading-relaxed text-fg-2">{p.d}</p>
          </li>
        ))}
      </ul>

      <h3 className="t-label mt-10 text-fg-3">What I use</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {STACK.map((s) => (
          <li key={s} className="rounded-full border border-line-strong px-4 py-2 font-semibold">
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-[70ch] text-sm text-fg-3">Private prompts, client data and API keys stay private. This shows the method, not anyone&apos;s confidential work.</p>
    </section>
  );
}
