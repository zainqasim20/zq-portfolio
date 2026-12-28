import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AgentGraph from "@/components/ai/AgentGraph";
import SectionHead from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "AI Lab: My Multi-Agent Workflow",
  description: "How Zain Qasim uses Claude, Claude Code, ChatGPT and custom multi-agent workflows, directed by voice, to design, build and produce video faster.",
  alternates: { canonical: "/ai-lab" },
};

const PRINCIPLES = [
  { t: "Agents draft, I decide", d: "AI produces first drafts in parallel. Every creative and technical decision is still mine." },
  { t: "Voice first", d: "I direct agents by speaking, with minimal mouse use. It keeps me thinking about the problem, not the tools." },
  { t: "Parallel, not sequential", d: "Research, design, code, video and copy run at the same time, so one person can carry several client projects." },
  { t: "Checks before people", d: "Builds, screenshots and basic accessibility checks run automatically before anything reaches a human." },
];

const STACK = ["Claude", "Claude Code", "ChatGPT", "OpenAI", "Custom AI agents", "AI sub-agents", "Multi-agent workflows", "Voice commands", "AI-assisted product design", "AI video production", "Workflow automation"];

export default function AILabPage() {
  return (
    <div className="page-enter">
      <PageHero
        label="AI Lab"
        lines={["One creative mind.", <span key="b" className="serif">Multiple AI agents.</span>]}
        intro="I work AI-first: custom Claude and OpenAI agents run research, design, code, video and content tasks in parallel, and I review everything before it ships. My CV puts it at roughly 10× faster than my old manual workflow."
      />

      <section className="wrap pb-16 md:pb-24" aria-label="Workflow diagram">
        <AgentGraph />
      </section>

      <section className="wrap border-t border-line py-16 md:py-24">
        <SectionHead label="Principles" lines={["How I keep AI", <span key="b" className="serif">useful and honest.</span>]} />
        {/* Stacking cards: each principle pins and the next slides over it. */}
        <ol className="mt-10 md:mt-14">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="sticky mb-6 md:mb-10" style={{ top: `calc(var(--header-h) + 16px + ${i * 22}px)` }}>
              <div
                className="relative grid min-h-[260px] overflow-hidden rounded-[28px] border border-line p-7 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)] md:min-h-[320px] md:grid-cols-[1fr_1.3fr] md:items-end md:gap-10 md:p-12"
                style={{ background: i % 2 ? "#121212" : "#0e0e0e" }}
              >
                <span aria-hidden className="pointer-events-none absolute -right-6 -top-10 font-[family-name:var(--ff-display)] text-[clamp(9rem,22vw,18rem)] font-bold leading-none tracking-[-0.06em] text-white/[0.04]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <span className="inline-flex h-10 items-center rounded-full bg-accent px-4 font-[family-name:var(--ff-display)] text-sm font-semibold text-ink">
                    {String(i + 1).padStart(2, "0")} / {String(PRINCIPLES.length).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-[family-name:var(--ff-display)] text-[clamp(1.8rem,4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.01em]">{p.t}</h3>
                </div>
                <p className="t-lead relative mt-6 text-fg-2 md:mt-0">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap border-t border-line py-16 md:py-24">
        <SectionHead label="Toolkit" lines={["What I use."]} aside={<p>Private prompts, client data and API keys stay private. This page shows the method, not anyone&apos;s confidential work.</p>} />
        <ul className="mt-12 flex flex-wrap gap-3">
          {STACK.map((s, i) => (
            <li key={s} className="t-h3 rounded-full border border-line-strong px-6 py-3" data-reveal style={{ ["--d" as string]: i * 40 }}>
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-14 text-fg-2" data-reveal>
          This website was itself designed and built with this workflow.{" "}
          <Link href="/contact" className="link-u text-fg">
            Want one like it? →
          </Link>
        </p>
      </section>
    </div>
  );
}
