import Link from "next/link";
import SplitLines from "@/components/motion/SplitLines";

const FLOW = [
  { k: "Voice", t: "I describe the task out loud." },
  { k: "Main agent", t: "Plans the work and splits it up." },
  { k: "Sub-agents", t: "Research, design, code, video and content run in parallel." },
  { k: "Quality checks", t: "Builds, tests and visual checks run automatically." },
  { k: "Human review", t: "I review and refine every layer by hand." },
  { k: "Delivery", t: "It ships." },
];

export default function AIPreview() {
  return (
    <section data-scene="3" data-scene-side="1" className="relative py-[16vh]" aria-labelledby="ai-title">
      <div className="wrap grid-12">
        <div className="col-span-12 md:col-span-7 lg:col-span-6">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-coral">05</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            AI workflow
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="ai-title">One creative mind.</span>, <span key="b" className="serif grad-text">Multiple AI agents.</span>]} className="t-h1" />
          <p className="t-lead mt-8 max-w-[44ch] text-fg-2" data-reveal>
            I build custom agents with Claude Code and OpenAI and direct them by voice. They do the heavy lifting in parallel; I make the decisions.
          </p>

          <ol className="relative mt-12 space-y-0 border-l border-line-strong pl-8">
            {FLOW.map((f, i) => (
              <li key={f.k} className="relative pb-7 last:pb-0" data-reveal style={{ ["--d" as string]: i * 90 }}>
                <span
                  aria-hidden
                  className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    f.k === "Human review" ? "border-coral bg-coral" : "border-blue-hi bg-bg"
                  }`}
                />
                <p className="t-label text-fg-3">{String(i + 1).padStart(2, "0")} · {f.k}</p>
                <p className="mt-1.5 text-fg">{f.t}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12" data-reveal>
            <Link href="/ai-lab" className="btn btn-ghost">
              Explore the AI Lab <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
