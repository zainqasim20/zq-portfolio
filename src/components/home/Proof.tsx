import Counter from "@/components/motion/Counter";
import SectionHead from "@/components/SectionHead";
import { formatMonth, type Capabilities, type Education, type Experience, type Profile } from "@/lib/content";

export function Achievements({ p }: { p: Profile }) {
  return (
    <section data-scene="4" data-scene-hide className="paper relative z-10 rounded-t-[36px] py-[14vh]" aria-labelledby="stats-title">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <p className="t-label mb-6 flex items-center gap-3 text-ink-2" data-reveal>
              <span className="text-coral">07</span>
              <span className="h-px w-8 bg-ink/20" aria-hidden />
              By the numbers
            </p>
            <h2 className="t-h1" id="stats-title">
              <span className="mask-line"><span>Four years,</span></span>
              <span className="mask-line" style={{ ["--d" as string]: 90 }}><span className="serif">measured honestly.</span></span>
            </h2>
          </div>
          <p className="col-span-12 text-ink-2 lg:col-span-4" data-reveal>Every number here comes straight from my CV.</p>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3">
          {p.stats.map((s, i) => (
            <div key={s.label} className="flex flex-col-reverse rounded-[22px] bg-white/70 p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-9" data-reveal style={{ ["--d" as string]: i * 70 }}>
              <dt className="mt-3 text-sm text-ink-2">{s.label}</dt>
              <dd className="t-display">
                <span className={["text-[#3b5bff]", "text-[#7c4dff]", "text-[#e8552f]"][i % 3]}>
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Timeline({ exp, edu }: { exp: Experience[]; edu: Education }) {
  return (
    <section data-scene="4" data-scene-hide className="relative z-10 bg-bg py-[14vh]" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead index="08" label="Experience" lines={[<span key="a" id="exp-title">Where I&apos;ve worked.</span>]} />
        <ol className="mt-14 border-t border-line">
          {exp.map((e, i) => (
            <li key={e.company + e.start} className="group grid-12 gap-y-3 border-b border-line py-8 transition-colors hover:bg-bg-2" data-reveal style={{ ["--d" as string]: i * 80 }}>
              <p className="t-label col-span-12 pt-1 text-fg-3 md:col-span-3">
                {formatMonth(e.start)} — {formatMonth(e.end)}
              </p>
              <div className="col-span-12 md:col-span-4">
                <h3 className="t-h3">{e.company}</h3>
                <p className="mt-1 text-fg-2">
                  {e.role} · {e.type}
                </p>
              </div>
              <p className="col-span-12 text-fg-2 md:col-span-5">{e.points[0]}</p>
            </li>
          ))}
          {edu.education.map((ed) => (
            <li key={ed.degree} className="grid-12 gap-y-3 border-b border-line py-8" data-reveal>
              <p className="t-label col-span-12 pt-1 text-fg-3 md:col-span-3">
                {formatMonth(ed.start)} — {formatMonth(ed.end)}
              </p>
              <div className="col-span-12 md:col-span-4">
                <h3 className="t-h3">{ed.school}</h3>
                <p className="mt-1 text-fg-2">{ed.degree}</p>
              </div>
              <p className="col-span-12 text-fg-2 md:col-span-5">
                {edu.certifications.map((c) => `${c.name} (${c.issuer}, ${c.year})`).join(" · ")}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Tools({ caps }: { caps: Capabilities }) {
  const all = caps.tools.flatMap((g) => g.items);
  return (
    <section data-scene="4" data-scene-hide className="relative z-10 overflow-hidden bg-bg py-[12vh]" aria-labelledby="tools-title">
      <div className="wrap">
        <p className="t-label flex items-center gap-3 text-fg-3" data-reveal id="tools-title">
          <span className="text-coral">09</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          Tools I use every day
        </p>
      </div>
      <div className="mt-10 flex select-none whitespace-nowrap" aria-hidden style={{ ["--marquee-speed" as string]: "55s" }}>
        <div className="marquee flex shrink-0">
          {[...all, ...all].map((t, i) => (
            <span key={i} className={`t-display px-[0.35em] ${i % 2 ? "serif grad-text" : "text-fg/90"}`}>
              {t}
              <span className="ml-[0.7em] not-italic text-coral">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="wrap mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
        {caps.tools.map((g) => (
          <div key={g.group} data-reveal>
            <p className="t-label text-fg-3">{g.group}</p>
            <ul className="mt-3 space-y-1.5 text-fg-2">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
