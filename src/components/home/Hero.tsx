import Link from "next/link";
import HeroLogo from "@/components/three/HeroLogo";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import type { Profile } from "@/lib/content";

export default function Hero({ p, hasShowreel }: { p: Profile; hasShowreel: boolean }) {
  return (
    <section className="hero-load relative overflow-hidden pt-[calc(var(--header-h)+1.5rem)]" aria-labelledby="hero-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>

      <div className="wrap relative">
        <div className="grid items-center gap-y-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-10">
          <div className="order-2 lg:order-1">
            <p className="t-label flex flex-wrap items-center gap-x-4 gap-y-2 text-fg-2" data-reveal style={{ ["--d" as string]: 80 }}>
              <span className="flex items-center gap-2 rounded-full bg-lime/10 px-3 py-1.5 text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                Available for projects
              </span>
              <span>{p.location}</span>
            </p>

            <h1 id="hero-title" className="t-mega mt-6 uppercase">
              <span className="mask-line" style={{ ["--d" as string]: 150 }}>
                <span>Zain</span>
              </span>
              <span className="mask-line" style={{ ["--d" as string]: 260 }}>
                <span>
                  Qasim<span className="text-lime">.</span>
                </span>
              </span>
              <span className="sr-only"> — {p.title}</span>
            </h1>

            <p className="mt-6 font-[family-name:var(--ff-display)] text-[clamp(1.15rem,2vw,1.9rem)] font-medium leading-tight tracking-[-0.03em]" data-reveal style={{ ["--d" as string]: 420 }}>
              AI Product Designer <span className="text-lime">&amp;</span> Developer
            </p>
            <p className="t-lead mt-4 max-w-[44ch] text-fg-2" data-reveal style={{ ["--d" as string]: 520 }}>
              I design products, build websites, animate stories and direct AI agents for brands in Pakistan, the UAE, Saudi Arabia and the UK.
            </p>
            <div className="mt-7 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 620 }}>
              <Magnetic>
                <Link href="/work" className="btn btn-primary">
                  See my projects <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href={hasShowreel ? "/motion#showreel" : "/motion"} className="btn btn-ghost">
                  <span aria-hidden>▶</span> {hasShowreel ? "Watch showreel" : "Watch the videos"}
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="order-1 px-1 lg:order-2" data-reveal style={{ ["--d" as string]: 200 }}>
            <HeroLogo className="mx-auto w-full max-w-[760px]" />
          </div>
        </div>

        {/* Stats: right under the hero, not buried at the bottom. */}
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line md:mt-14 md:grid-cols-3 lg:grid-cols-6" aria-label="Key numbers">
          {p.stats.map((s, i) => (
            <div
              key={s.label}
              className="group flex flex-col-reverse justify-end bg-bg p-5 transition-colors duration-300 hover:bg-surface md:p-6"
              data-reveal
              style={{ ["--d" as string]: 700 + i * 70 }}
            >
              <dt className="mt-2 text-[0.82rem] leading-snug text-fg-2">{s.label}</dt>
              <dd className="font-[family-name:var(--ff-display)] text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-300 group-hover:text-lime">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
