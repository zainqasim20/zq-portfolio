import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import type { Profile } from "@/lib/content";

/**
 * Hero: headline + CTAs on the left, Zain's real photo in a tall card on the
 * right (spinning "available" badge on its corner), and the key numbers as a
 * clean full-width row underneath.
 */
export default function Hero({ p, projectCount, hasShowreel }: { p: Profile; projectCount: number; hasShowreel: boolean }) {
  const pick = (re: RegExp) => p.stats.find((s) => re.test(s.label));
  const brands = pick(/brands/i);
  const videos = pick(/videos/i);
  const stats = [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: projectCount, suffix: "", label: "Projects shipped" },
    ...(brands ? [{ value: brands.value, suffix: brands.suffix ?? "", label: "Brands served" }] : []),
    ...(videos ? [{ value: videos.value, suffix: videos.suffix ?? "", label: "Videos made" }] : []),
  ];
  const ring = "AVAILABLE FOR PROJECTS • OPEN TO WORK • ";

  return (
    <section className="hero-load relative overflow-hidden pt-[calc(var(--header-h)+1.25rem)] pb-10 md:pb-14" aria-labelledby="hero-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>

      <div className="wrap relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_400px] lg:gap-14 xl:grid-cols-[1fr_440px]">
          {/* left: who + what + CTAs */}
          <div>
            <p className="t-label flex flex-wrap items-center gap-x-4 gap-y-2 text-fg-3" data-reveal style={{ ["--d" as string]: 60 }}>
              <span className="flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                Available for projects
              </span>
              <span>{p.location}</span>
            </p>

            <h1 id="hero-title" className="t-display mt-6">
              <span className="mask-line" style={{ ["--d" as string]: 120 }}>
                <span>Hi, I&apos;m Zain.</span>
              </span>
              <span className="mask-line" style={{ ["--d" as string]: 220 }}>
                <span>
                  I design <span className="serif">&amp; build</span>
                </span>
              </span>
              <span className="mask-line" style={{ ["--d" as string]: 320 }}>
                <span>with AI.</span>
              </span>
              <span className="sr-only"> Zain Qasim — {p.title}</span>
            </h1>

            <p className="t-lead mt-6 max-w-[46ch] text-fg-2" data-reveal style={{ ["--d" as string]: 450 }}>
              AI Product Designer &amp; Developer. Products, websites, motion and AI agents for brands in Pakistan, the UAE, Saudi Arabia and the UK.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 550 }}>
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

          {/* right: real photo card */}
          <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none" data-reveal style={{ ["--d" as string]: 250 }}>
            <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[32px] border border-line bg-surface">
              <Image quality={92} src={p.portrait ?? "/media/profile/zain-portrait.jpg"} alt="Zain Qasim" fill priority sizes="(min-width:1024px) 440px, 90vw" className="object-cover object-[50%_30%]" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <p className="font-[family-name:var(--ff-display)] text-2xl font-semibold leading-none">Zain Qasim</p>
                  <p className="mt-1.5 text-sm text-white/75">{p.title}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden /> Lahore
                </span>
              </div>
            </div>
            {/* spinning badge on the card's corner */}
            <div aria-hidden className="absolute -right-2 -top-8 grid h-[104px] w-[104px] place-items-center rounded-full bg-accent text-ink shadow-[var(--shadow)] sm:-left-10 sm:right-auto sm:-top-8 sm:h-[128px] sm:w-[128px]">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="hero-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                </defs>
                <text fontSize="8.6" fontWeight="700" fill="currentColor" fontFamily="var(--ff-body)">
                  <textPath href="#hero-ring" textLength="236" lengthAdjust="spacing">
                    {ring}
                  </textPath>
                </text>
              </svg>
              <svg width="30" height="30" viewBox="0 0 24 24" className="relative">
                <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* the numbers: one clean row */}
        <dl className="mt-12 grid grid-cols-2 border-t border-line md:mt-16 md:grid-cols-4" data-reveal style={{ ["--d" as string]: 650 }}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-2 py-6 md:py-8 ${i % 2 === 1 ? "pl-5 md:pl-8" : "pr-5"} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}
            >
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
