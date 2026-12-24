import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import LiveCursors from "./LiveCursors";
import TypedIntro from "./TypedIntro";
import type { Profile } from "@/lib/content";

/**
 * Hero (after the "design engineer portfolio" reel Zain shared): a giant
 * outlined PORTFOLIO word whose letters fill in one by one, Zain's real
 * black-and-white cut-out standing in front of it, Figma-style live cursors
 * drifting around, "I design it. I build it. I ship it." bottom-left and a
 * self-typing intro in a selection box bottom-right. Numbers row below.
 */
const WORD = "PORTFOLIO";
// hover colour per letter (no blue/orange — Zain's palette rule)
const HUES = ["#c8ff3d", "#3ddc84", "#b69cff", "#ff7ab6", "#fde047", "#5eead4", "#f87171", "#e879f9", "#a3e635"];

export default function Hero({ p, projectCount }: { p: Profile; projectCount: number; hasShowreel: boolean }) {
  const pick = (re: RegExp) => p.stats.find((s) => re.test(s.label));
  const brands = pick(/brands/i);
  const videos = pick(/videos/i);
  const stats = [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: projectCount, suffix: "", label: "Projects shipped" },
    ...(brands ? [{ value: brands.value, suffix: brands.suffix ?? "", label: "Brands served" }] : []),
    ...(videos ? [{ value: videos.value, suffix: videos.suffix ?? "", label: "Videos made" }] : []),
  ];

  return (
    <section className="hero-load relative overflow-hidden" aria-labelledby="hero-title">
      <div className="relative flex min-h-[100svh] flex-col pt-[var(--header-h)] lg:block lg:h-[100svh] lg:min-h-[680px]">
        {/* grid + glow */}
        <span aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
        <span aria-hidden className="pointer-events-none absolute bottom-[-20%] left-1/2 h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-[var(--glow)] opacity-70 blur-[120px]" />

        {/* the giant word */}
        <p aria-hidden className="hero-word relative z-[1] mt-4 select-none whitespace-nowrap text-center font-[family-name:var(--ff-display)] text-[15.6vw] font-bold leading-[0.8] tracking-[-0.045em] lg:absolute lg:inset-x-0 lg:top-[calc(var(--header-h)+1vh)] lg:mt-0 lg:text-[16.6vw]">
          {WORD.split("").map((c, i) => (
            <span key={i} style={{ ["--i" as string]: i, ["--c" as string]: HUES[i % HUES.length] }}>
              <span>{c}</span>
            </span>
          ))}
        </p>

        {/* Zain, real photo */}
        <div className="pointer-events-none relative z-[2] mx-auto -mt-[12vw] h-[62svh] w-full max-w-[520px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[82%] lg:max-w-none lg:-translate-x-1/2" data-reveal style={{ ["--d" as string]: 200 }}>
          <Image src="/media/profile/zain-hero.webp" alt="Zain Qasim" fill priority quality={92} sizes="(min-width:1024px) 40vw, 90vw" className="object-contain object-bottom" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-bg to-transparent" />
        </div>

        <LiveCursors />

        {/* bottom-left: who + the three lines */}
        <div className="wrap relative z-[4] pb-6 pt-6 lg:absolute lg:bottom-10 lg:left-0 lg:max-w-[560px] lg:pb-0 lg:pt-0">
          <p className="t-label text-fg-3" data-reveal style={{ ["--d" as string]: 300 }}>
            <span className="text-lime">{"//"}</span> {p.title} — {p.location.split(",")[0]}
          </p>
          <h1 id="hero-title" className="mt-3 font-[family-name:var(--ff-display)] text-[clamp(2.4rem,4.6vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em]">
            <span className="mask-line" style={{ ["--d" as string]: 380 }}>
              <span>I design it.</span>
            </span>
            <span className="mask-line" style={{ ["--d" as string]: 460 }}>
              <span>I build it.</span>
            </span>
            <span className="mask-line relative" style={{ ["--d" as string]: 540 }}>
              <span className="text-lime">I ship it.</span>
            </span>
            <span className="sr-only"> Zain Qasim, {p.title}</span>
          </h1>
          <p className="t-label mt-4 flex items-center gap-2 text-fg-3" data-reveal style={{ ["--d" as string]: 620 }}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
            Available for projects
          </p>
        </div>

        {/* bottom-right: typed intro + CTAs */}
        <div className="wrap relative z-[4] pb-10 lg:absolute lg:bottom-10 lg:right-0 lg:w-[min(440px,34vw)] lg:px-0 lg:pb-0 lg:pr-[var(--gutter)]" data-reveal style={{ ["--d" as string]: 500 }}>
          <div className="mt-6 lg:mt-0">
            <TypedIntro text="Hi, I'm Zain. I take products from a blank Figma file to a live website, plus the motion and AI agents around it." />
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/work" className="btn btn-primary">
                Selected work <span aria-hidden>→</span>
              </Link>
            </Magnetic>
            <Link href="/contact" className="btn btn-ghost">
              Start a project <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        <span aria-hidden className="t-label absolute bottom-4 right-[var(--gutter)] z-[4] hidden text-fg-3 lg:block">Scroll ↓</span>
      </div>

      {/* the numbers */}
      <div className="wrap relative z-[4]">
        <dl className="grid grid-cols-2 border-t border-line md:grid-cols-4" data-reveal>
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse gap-2 py-6 md:py-8 ${i % 2 === 1 ? "border-l border-line pl-5" : "pr-5"} ${i > 0 ? "md:border-l md:pl-8" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}>
              <dt className="text-sm text-fg-3">{s.label}</dt>
              <dd className="font-[family-name:var(--ff-display)] text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.03em]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
