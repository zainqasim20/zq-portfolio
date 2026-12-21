import SplitLines from "@/components/motion/SplitLines";
import type { Capabilities as Caps } from "@/lib/content";

export default function Capabilities({ caps }: { caps: Caps }) {
  return (
    <section data-scene="2" data-scene-side="1" className="relative py-[16vh]" aria-labelledby="caps-title">
      <div className="wrap grid-12">
        <div className="col-span-12 md:col-span-7 lg:col-span-6">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-blue-hi">03</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Capabilities
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="caps-title">Design, code,</span>, "agents and motion."]} className="t-h1" />
          <p className="t-lead mt-8 max-w-[40ch] text-fg-2" data-reveal>
            Four disciplines, one workflow. Each one makes the others faster.
          </p>

          <div className="mt-12 border-t border-line">
            {caps.services.map((s, i) => (
              <details key={s.id} className="group border-b border-line" data-reveal style={{ ["--d" as string]: i * 80 }} open={i === 0}>
                <summary className="flex cursor-pointer list-none items-baseline gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="t-label text-fg-3">{s.number}</span>
                  <span className="t-h3 flex-1 transition-colors group-hover:text-blue-hi">{s.title}</span>
                  <span aria-hidden className="relative h-3 w-3 shrink-0 self-center">
                    <span className="absolute left-0 top-1/2 h-px w-3 bg-fg" />
                    <span className="absolute left-0 top-1/2 h-px w-3 rotate-90 bg-fg transition-transform duration-300 group-open:rotate-0" />
                  </span>
                </summary>
                <div className="pb-8 pl-[calc(0.72rem*4+1.5rem)]">
                  <p className="max-w-[46ch] text-fg-2">{s.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="rounded-full bg-surface px-3 py-1.5 text-sm text-fg-2">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
