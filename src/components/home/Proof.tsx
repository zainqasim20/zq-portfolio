import Counter from "@/components/motion/Counter";
import SectionHead from "@/components/SectionHead";
import { formatMonth, type Capabilities, type Education, type Experience, type Profile } from "@/lib/content";

export function Achievements({ p }: { p: Profile }) {
  return (
    <section data-scene="4" data-scene-hide className="relative z-10 bg-bg py-[14vh]" aria-labelledby="stats-title">
      <div className="wrap">
        <SectionHead index="06" label="By the numbers" lines={[<span key="a" id="stats-title">Four years,</span>, <span key="b" className="text-fg-2">measured honestly.</span>]} />
        <dl className="mt-16 grid grid-cols-2 border-l border-t border-line md:grid-cols-3">
          {p.stats.map((s, i) => (
            <div key={s.label} className="border-b border-r border-line p-6 md:p-10" data-reveal style={{ ["--d" as string]: i * 70 }}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="t-display text-fg">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              <p className="mt-3 text-sm text-fg-2" aria-hidden>
                {s.label}
              </p>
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
        <SectionHead index="07" label="Experience" lines={[<span key="a" id="exp-title">Where I&apos;ve worked.</span>]} />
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
          <span className="text-blue-hi">08</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          Tools I use every day
        </p>
      </div>
      <div className="mt-10 flex select-none whitespace-nowrap" aria-hidden style={{ ["--marquee-speed" as string]: "55s" }}>
        <div className="marquee flex shrink-0">
          {[...all, ...all].map((t, i) => (
            <span key={i} className="t-display px-[0.35em] text-fg/90">
              {t}
              <span className="ml-[0.7em] text-blue">✦</span>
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
