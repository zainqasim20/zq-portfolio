import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import HeroWalk from "./HeroWalk";
import LiveCursors from "./LiveCursors";
import TypedIntro from "./TypedIntro";
import OutlineWord from "@/components/motion/OutlineWord";
import type { Profile } from "@/lib/content";

/**
 * Hero (after the "design engineer portfolio" reel Zain shared): a giant
 * PORTFOLIO word whose letters drop in from above and below, Zain's real
 * black-and-white cut-out standing in front of it, live cursors of his AI and
 * video tools drifting around, "I design it. I build it. I ship it." bottom-left and a
 * self-typing intro in a selection box bottom-right. Numbers row below.
 */
const WORD = "PORTFOLIO";
const INTRO = [
  "Hi, I'm Zain. I take products from a blank page to a live website, plus the motion and AI agents around it.",
  "I direct Claude and ChatGPT agents by voice. They draft in parallel, and I decide what ships.",
  "Then I make the motion graphics, 3D and video ads that launch it.",
];

export default function Hero({ p, projectCount }: { p: Profile; projectCount: number }) {
  const pick = (re: RegExp) => p.stats.find((s) => re.test(s.label));
  const brands = pick(/brands/i);
  const faster = pick(/faster/i);
  const stats = [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: projectCount, suffix: "", label: "Projects shipped" },
    ...(brands ? [{ value: brands.value, suffix: brands.suffix ?? "", label: "Brands served" }] : []),
    ...(faster ? [{ value: faster.value, suffix: faster.suffix ?? "", label: faster.label }] : []),
  ];

  return (
    <section className="hero-load relative overflow-hidden" aria-labelledby="hero-title">
      <div className="relative flex min-h-[max(600px,calc(100svh-64px))] flex-col pt-[var(--header-h)] lg:block lg:h-[100svh] lg:min-h-[680px]">
        {/* grid + glow */}
        <span aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
        {/* where the lime light on him comes from: a studio tube light hanging on his left (our right) */}
        <span aria-hidden className="hero-lamp" />

        {/* the giant word */}
        <p className="relative z-[1] mt-2 text-center text-[15.6vw] leading-[0.8] tracking-[-0.045em] lg:absolute lg:inset-x-0 lg:top-[calc(var(--header-h)+1vh)] lg:mt-0 lg:text-[16vw]">
          <OutlineWord word={WORD} followHero />
        </p>

        {/* Zain, real photo; HeroWalk plays his walk-in once, then hands over to it */}
        <div className="pointer-events-none relative z-[2] mx-auto -mb-14 -mt-[12vw] min-h-[250px] w-full max-w-[520px] flex-1 basis-0 lg:absolute lg:mb-0 lg:min-h-0 lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[82%] lg:max-w-none lg:-translate-x-1/2">
          <HeroWalk>
            {/* ChatGPT's file as it is; the box only shifts so his head sits on the page centre */}
            <div className="relative mx-auto aspect-[2/3] h-full max-w-full translate-x-[3.7%] [mask-image:linear-gradient(to_top,transparent,#000_20%)]">
              <Image src="/media/profile/zain-v7.png" alt="Zain Qasim" fill priority quality={90} sizes="(min-width:1024px) 45vw, 90vw" className="object-contain object-bottom" />
              {/* the same photo, darker and brighter: fades in with the lamp's flicker (.lit) */}
              {["lit-dark", "lit-bright"].map((c) => (
                <Image key={c} src="/media/profile/zain-v7.png" alt="" aria-hidden fill quality={90} sizes="(min-width:1024px) 45vw, 90vw" className={`lit ${c} object-contain object-bottom`} />
              ))}
            </div>
          </HeroWalk>
        </div>

        <LiveCursors />

        {/* bottom-left: who + the three lines */}
        <div className="wrap relative z-[4] lg:absolute lg:bottom-10 lg:left-0 lg:max-w-[560px] lg:pb-0 lg:pt-0">
          <p className="t-label text-fg-3" data-reveal style={{ ["--d" as string]: 300 }}>
            <span className="text-lime">{"//"}</span> {p.title} — {p.location.split(",")[0]}
          </p>
          <h1 id="hero-title" data-keep-clear className="mt-2 font-[family-name:var(--ff-display)] text-[clamp(2.1rem,4.6vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em]">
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
          <p className="t-label mt-4 flex items-center gap-2 text-fg-3 max-lg:hidden" data-reveal style={{ ["--d" as string]: 620 }}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
            Available for projects
          </p>
        </div>

        {/* bottom-right: typed intro + CTAs */}
        <div className="wrap relative z-[4] pb-5 lg:absolute lg:bottom-10 lg:right-0 lg:w-[min(440px,34vw)] lg:px-0 lg:pb-0 lg:pr-[var(--gutter)]" data-reveal style={{ ["--d" as string]: 500 }}>
          <div className="mt-6 lg:mt-0" data-keep-clear>
            <TypedIntro lines={INTRO} />
          </div>
          <div className="mt-9 flex gap-2 max-lg:[&_.btn]:min-h-11 max-lg:[&_.btn]:px-4 max-lg:[&_.btn]:text-[0.84rem] max-[379px]:[&_.btn]:px-3 max-[379px]:[&_.btn]:text-[0.78rem] lg:flex-wrap lg:gap-3">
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
            <div key={s.label} className={`flex flex-col-reverse gap-1 py-4 md:gap-2 md:py-8 ${i % 2 === 1 ? "border-l border-line pl-5" : "pr-5"} ${i > 0 ? "md:border-l md:pl-8" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}>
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
