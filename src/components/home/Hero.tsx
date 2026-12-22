import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import Counter from "@/components/motion/Counter";
import type { Profile } from "@/lib/content";

const has = (f: string) => fs.existsSync(path.join(process.cwd(), "public/media/profile", f));

/**
 * Hero: text on the left; on the right Zain's cartoon "breaks out" of a lime
 * card (head above the card edge), with the key numbers as glass badges
 * floating around it. Cartoon outfit follows the theme (public/media/profile/hero-dark|light.png).
 */
export default function Hero({ p, projectCount, hasShowreel }: { p: Profile; projectCount: number; hasShowreel: boolean }) {
  const pick = (re: RegExp) => p.stats.find((s) => re.test(s.label));
  const brands = pick(/brands/i);
  const videos = pick(/videos/i);
  const stats = [
    { value: 4, suffix: "+", label: "Years experience", pos: "left-[-6%] top-[18%]", d: "0s" },
    { value: projectCount, suffix: "", label: "Projects", pos: "right-[-6%] top-[30%]", d: "-2s" },
    ...(brands ? [{ value: brands.value, suffix: brands.suffix ?? "", label: "Brands", pos: "left-[-4%] bottom-[16%]", d: "-4s" }] : []),
    ...(videos ? [{ value: videos.value, suffix: videos.suffix ?? "", label: "Videos made", pos: "right-[-3%] bottom-[8%]", d: "-1s" }] : []),
  ];
  const dark = has("hero-dark.png") ? "/media/profile/hero-dark.png" : p.portrait;
  const light = has("hero-light.png") ? "/media/profile/hero-light.png" : dark;
  const cutout = has("hero-dark.png");

  return (
    <section className="hero-load relative overflow-hidden pt-[calc(var(--header-h)+1.5rem)] pb-10 md:pb-16" aria-labelledby="hero-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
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

        {/* right: cartoon breaking out of the card + floating stat badges */}
        <div className="relative mx-auto w-full max-w-[520px]" data-reveal style={{ ["--d" as string]: 250 }}>
          <div className="relative aspect-[4/4.6]">
            {/* the card */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 top-[22%] overflow-hidden rounded-[36px] bg-accent">
              <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#080808_1px,transparent_1px)] [background-size:14px_14px]" />
              <span className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[10px] border-ink/15" />
            </div>
            {/* the cartoon (head rises above the card) */}
            {dark && (
              <div className={`absolute inset-x-[4%] bottom-0 ${cutout ? "top-0" : "top-[22%] overflow-hidden rounded-[36px]"}`}>
                <Image quality={92} src={dark} alt="Zain Qasim" fill priority sizes="(min-width:1024px) 40vw, 90vw" className={`theme-dark-only object-contain object-bottom ${cutout ? "drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]" : "object-cover"}`} />
                {light && <Image quality={92} src={light} alt="" fill priority sizes="(min-width:1024px) 40vw, 90vw" className={`theme-light-only object-contain object-bottom ${cutout ? "drop-shadow-[0_20px_30px_rgba(0,0,0,0.2)]" : "object-cover"}`} />}
              </div>
            )}
            {/* floating glass stat badges */}
            {stats.map((s) => (
              <div
                key={s.label}
                className={`hero-badge absolute z-10 hidden items-center gap-3 sm:flex rounded-2xl border border-line bg-surface/85 px-4 py-3 shadow-[var(--shadow)] backdrop-blur-xl ${s.pos}`}
                style={{ animationDelay: s.d }}
              >
                <span className="font-[family-name:var(--ff-display)] text-[1.7rem] font-semibold leading-none">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="max-w-[6.5rem] text-[11px] font-semibold uppercase leading-tight tracking-[0.08em] text-fg-3">{s.label}</span>
              </div>
            ))}
          </div>
          {/* phones: the numbers as a compact row under the card */}
          <dl className="mt-4 grid grid-cols-4 gap-2 sm:hidden">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-line bg-surface px-2 py-3 text-center">
                <dt className="mt-1 text-[9px] font-semibold uppercase leading-tight tracking-[0.06em] text-fg-3">{s.label}</dt>
                <dd className="font-[family-name:var(--ff-display)] text-xl font-semibold leading-none">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
