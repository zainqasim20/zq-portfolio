import Link from "next/link";
import Monogram from "@/components/brand/Monogram";
import Magnetic from "@/components/motion/Magnetic";
import type { Profile } from "@/lib/content";

export default function Hero({ p, hasShowreel }: { p: Profile; hasShowreel: boolean }) {
  return (
    <section
      data-scene="0"
      data-scene-side="1"
      className="hero-load relative flex min-h-[100svh] flex-col justify-between pt-[calc(var(--header-h)+2rem)] pb-8"
      aria-labelledby="hero-title"
    >
      {/* Static monogram: shown until WebGL is ready, and kept if it never is. */}
      <div
        aria-hidden
        className="hero-fallback pointer-events-none absolute right-[5vw] top-[16%] w-[42vw] max-w-[520px] text-fg/85 transition-opacity duration-1000 md:top-1/2 md:w-[34vw] md:-translate-y-1/2"
      >
        <Monogram size={520} className="mono-draw h-auto w-full" title="" />
      </div>

      <div className="wrap relative">
        <p className="t-label flex flex-wrap items-center gap-x-4 gap-y-2 text-fg-2" data-reveal style={{ ["--d" as string]: 100 }}>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3ddc84] [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
            Available for projects
          </span>
          <span className="text-fg-3">/</span>
          <span>{p.location}</span>
          <span className="text-fg-3">/</span>
          <span>{p.yearsExperience} years</span>
        </p>
      </div>

      <div className="wrap relative">
        <h1 id="hero-title" className="t-mega uppercase">
          <span className="mask-line" style={{ ["--d" as string]: 150 }}>
            <span>Zain</span>
          </span>
          <span className="mask-line" style={{ ["--d" as string]: 260 }}>
            <span>
              Qasim<span className="text-blue">.</span>
            </span>
          </span>
          <span className="sr-only"> — {p.title}</span>
        </h1>

        <div className="mt-8 grid-12 items-end gap-y-8 md:mt-10">
          <div className="col-span-12 md:col-span-5">
            <p className="t-h3 text-fg" aria-hidden>
              <span className="mask-line" style={{ ["--d" as string]: 420 }}>
                <span>AI Product Designer</span>
              </span>
              <span className="mask-line" style={{ ["--d" as string]: 500 }}>
                <span className="text-fg-2">&amp; Developer.</span>
              </span>
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
            <p className="t-lead max-w-[30ch] text-fg-2" data-reveal style={{ ["--d" as string]: 600 }}>
              {p.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 700 }}>
              <Magnetic>
                <Link href="/work" className="btn btn-primary">
                  Explore my work <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              {hasShowreel ? (
                <Magnetic>
                  <Link href="/motion#showreel" className="btn btn-ghost">
                    <span aria-hidden>▶</span> Watch showreel
                  </Link>
                </Magnetic>
              ) : (
                <Magnetic>
                  <Link href="/motion" className="btn btn-ghost">
                    <span aria-hidden>▶</span> Motion work
                  </Link>
                </Magnetic>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-5" data-reveal style={{ ["--d" as string]: 850 }}>
          <ul className="flex gap-5 text-sm text-fg-2">
            {p.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-u hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="t-label hidden items-center gap-3 text-fg-3 sm:flex" aria-hidden>
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-fg [animation:scrollcue_1.8s_var(--ease-in-out)_infinite]" />
            </span>
          </span>
        </div>
      </div>
      <style>{`
        @keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}
        html[data-webgl="on"] .hero-fallback{opacity:0}
      `}</style>
    </section>
  );
}
