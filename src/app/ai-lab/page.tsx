import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AgentGraph from "@/components/ai/AgentGraph";
import SectionHead from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "AI Lab",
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
        lines={["One creative mind.", <span key="b" className="serif grad-text">Multiple AI agents.</span>]}
        intro="I work AI-first: custom Claude and OpenAI agents run research, design, code, video and content tasks in parallel, and I review everything before it ships. My CV puts it at roughly 10× faster than my old manual workflow."
      />

      <section className="wrap pb-[12vh]" aria-label="Workflow diagram">
        <AgentGraph />
      </section>

      <section className="wrap border-t border-line py-[12vh]">
        <SectionHead label="Principles" lines={["How I keep AI", <span key="b" className="serif grad-text">useful and honest.</span>]} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="bg-bg p-8 md:p-10" data-reveal style={{ ["--d" as string]: i * 80 }}>
              <p className="t-label text-blue-hi">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-h3 mt-4">{p.t}</h3>
              <p className="mt-3 text-fg-2">{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap border-t border-line py-[12vh]">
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
