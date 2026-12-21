import SplitLines from "@/components/motion/SplitLines";
import type { Profile } from "@/lib/content";

const STEPS = ["Research", "Design", "Build", "Automate", "Animate", "Ship"];

export default function Intro({ p }: { p: Profile }) {
  return (
    <section data-scene="1" data-scene-side="1" className="relative py-[18vh]" aria-labelledby="intro-title">
      <div className="wrap grid-12">
        <div className="col-span-12 md:col-span-7 lg:col-span-6">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-coral">01</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Introduction
          </p>
          <SplitLines
            as="h2"
            lines={["One person.", "From research", <span key="r" className="serif grad-text">to release.</span>]}
            className="t-display"
          />
          <div className="mt-12 space-y-5 text-fg-2 t-lead" data-reveal style={{ ["--d" as string]: 150 }}>
            <p>{p.about[0]}</p>
            <p>{p.about[1]}</p>
          </div>
          <ol className="mt-12 flex flex-wrap gap-2" aria-label="How I work">
            {STEPS.map((s, i) => (
              <li
                key={s}
                className="t-label rounded-full border border-line-strong bg-bg/50 px-4 py-2.5 text-fg-2 backdrop-blur"
                data-reveal
                style={{ ["--d" as string]: 200 + i * 60 }}
              >
                <span className="mr-2 text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
