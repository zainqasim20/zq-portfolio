import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Mascot3D from "@/components/brand/Mascot3D";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import type { Profile } from "@/lib/content";

const RING = "DESIGN ✦ WEBSITES ✦ AI AGENTS ✦ MOTION ✦ VIDEO ✦ ";

function charSrc(name: string) {
  return fs.existsSync(path.join(process.cwd(), "public/media/profile", name)) ? `/media/profile/${name}` : null;
}

/**
 * Hero: giant name across the full width, the 3D character standing in front
 * of it, a frosted stats card beside the character, and a spinning ring of
 * disciplines. Everything above the fold, nothing wasted.
 */
export default function Hero({ p, projectCount, hasShowreel }: { p: Profile; projectCount: number; hasShowreel: boolean }) {
  const dark = charSrc("mascot-dark.glb"); // 3D mascot present?
  const pick = (re: RegExp) => p.stats.find((s) => re.test(s.label));
  const brands = pick(/brands/i);
  const videos = pick(/videos/i);
  const stats = [
    { value: 4, suffix: "+", label: "Years" },
    { value: projectCount, suffix: "", label: "Projects" },
    ...(brands ? [{ value: brands.value, suffix: brands.suffix ?? "", label: "Brands" }] : []),
    ...(videos ? [{ value: videos.value, suffix: videos.suffix ?? "", label: "Videos" }] : []),
  ];

  return (
    <section className="hero-load relative overflow-hidden pt-[calc(var(--header-h)+0.5rem)]" aria-labelledby="hero-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>

      <div className="wrap relative">
        <div className="flex flex-wrap items-center justify-between gap-3" data-reveal style={{ ["--d" as string]: 60 }}>
          <span className="t-label flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-lime">
            <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
            Available for projects
          </span>
          <span className="t-label text-fg-3">{p.location} · Working worldwide</span>
        </div>

        {/* Stage: giant name behind, character in front */}
        <div className="relative mt-4 md:mt-2">
          <h1 id="hero-title" className="t-mega relative z-0 select-none whitespace-nowrap text-center text-[clamp(3.4rem,15.6vw,16rem)] leading-[0.82]">
            <span className="mask-line" style={{ ["--d" as string]: 120 }}>
              <span>
                ZAIN QASIM<span className="text-lime">.</span>
              </span>
            </span>
            <span className="sr-only"> — {p.title}</span>
          </h1>

          <div className={`relative z-10 grid items-end gap-6 ${dark ? "-mt-[6vw] md:-mt-[8vw] md:grid-cols-[1fr_minmax(0,1.1fr)_1fr]" : "mt-8 md:mt-12 md:grid-cols-2"}`}>
            {/* left: role + CTAs */}
            <div className="order-2 md:order-1 md:pb-10" data-reveal style={{ ["--d" as string]: 420 }}>
              <p className="font-[family-name:var(--ff-display)] text-[clamp(1.5rem,2.4vw,2.3rem)] font-semibold leading-[1.05] tracking-[-0.01em]">
                AI Product Designer <span className="serif">&amp; Developer</span>
              </p>
              <p className="mt-4 max-w-[36ch] text-fg-2">
                I design products, build websites, animate stories and direct AI agents for brands in Pakistan, the UAE, Saudi Arabia and the UK.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="/work" className="btn btn-primary">
                    See my projects <span aria-hidden>→</span>
                  </Link>
                </Magnetic>
                <Link href={hasShowreel ? "/motion#showreel" : "/motion"} className="btn btn-ghost">
                  <span aria-hidden>▶</span> Watch videos
                </Link>
              </div>
            </div>

            {/* centre: the character */}
            {dark && (
            <div className="relative order-1 mx-auto w-full max-w-[560px] md:order-2" data-reveal style={{ ["--d" as string]: 200 }}>
              <Mascot3D className="aspect-square w-full" />
              <svg viewBox="0 0 200 200" className="spin-slow pointer-events-none absolute -right-4 -top-4 hidden h-28 w-28 text-fg-2 md:block" aria-hidden>
                <defs>
                  <path id="ring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
                </defs>
                <text fontSize="12.5" fontWeight="700" letterSpacing="1.6" fill="currentColor" fontFamily="var(--ff-body)">
                  <textPath href="#ring">{RING}</textPath>
                </text>
                <circle cx="100" cy="100" r="16" fill="var(--accent)" />
              </svg>
            </div>
            )}

            {/* right: frosted stats card */}
            <div className="order-3 md:pb-10" data-reveal style={{ ["--d" as string]: 560 }}>
              <dl className="grid grid-cols-4 gap-px overflow-hidden rounded-[22px] border border-line bg-line shadow-[var(--shadow)] md:ml-auto md:max-w-[360px] md:grid-cols-2">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse bg-surface/85 p-4 backdrop-blur-xl md:p-5">
                    <dt className="t-label mt-1 text-fg-3">{s.label}</dt>
                    <dd className="font-[family-name:var(--ff-display)] text-[clamp(1.7rem,3vw,2.8rem)] font-semibold leading-none tracking-[-0.01em]">
                      <Counter value={s.value} suffix={s.suffix} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
