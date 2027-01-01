import type { Metadata } from "next";
import Image from "next/image";
import Monogram from "@/components/brand/Monogram";
import ScrollFill from "@/components/motion/ScrollFill";
import Counter from "@/components/motion/Counter";
import SectionHead from "@/components/SectionHead";
import SplitLines from "@/components/motion/SplitLines";
import ToolLogo from "@/components/about/ToolLogo";
import { formatMonth, getCapabilities, getEducation, getExperience, getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "About: AI Designer in Lahore",
  description: "Zain Qasim: AI Designer & Developer in Lahore with 4+ years across product design, websites, AI agents and motion. Experience, education and certifications.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const p = getProfile();
  const exp = getExperience();
  const edu = getEducation();
  const caps = getCapabilities();

  return (
    <div className="page-enter">
      <section className="hero-load wrap grid-12 gap-y-7 md:gap-y-12 pt-[calc(var(--header-h)+18px)] md:pt-[calc(var(--header-h)+5vh)] pb-10 md:pb-24">
        <div className="col-span-12 lg:col-span-7">
          <p className="t-label mb-4 flex md:mb-8 items-center gap-3 text-fg-3" data-reveal>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            About
          </p>
          <SplitLines as="h1" lines={["I design it,", "build it,", <span key="c" className="serif whitespace-nowrap">bring it to life.</span>]} className="t-display max-[350px]:text-[2.4rem]" />
          <div className="t-lead mt-6 max-w-[50ch] space-y-3.5 max-md:text-[1rem] md:mt-12 md:space-y-6 text-fg-2" data-reveal>
            {p.about.map((para) => (
              <p key={para.slice(0, 20)}>{para}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-10" data-reveal>
            <a href={p.cv} download className="btn btn-primary">
              Download CV <span aria-hidden>↓</span>
            </a>
            <a href="/contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          {/* lime light from the right wall: the source of the light on him in the photo */}
          <div className="clip-reveal relative aspect-[6/5] overflow-hidden md:aspect-[4/5] rounded-[14px] border border-line bg-[linear-gradient(100deg,#0d0d0d_30%,#2c3a0c_58%,#8fbd24_86%,#c8ff3d)]">
            {p.portrait ? (
              <Image quality={90} src="/media/profile/zain-v7.png" alt="Zain Qasim" fill sizes="(min-width:1024px) 30vw, 92vw" className="object-contain object-bottom pt-6" priority />
            ) : (
              <div className="absolute inset-0 flex flex-col justify-between p-8" style={{ background: "radial-gradient(90% 70% at 80% 10%, #c8ff3d22, transparent 60%), radial-gradient(70% 60% at 0% 100%, #c8ff3d10, transparent 60%)" }}>
                <Monogram size={56} />
                <div>
                  <p className="t-h2">Zain Qasim</p>
                  <p className="mt-2 text-fg-2">{p.title}</p>
                  <p className="t-label mt-6 text-fg-3">{p.location}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wrap pb-10 md:py-14" aria-label="By the numbers">
        {/* Bento of numbers: one hero stat in lime, the rest as compact tiles. */}
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {p.stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ ["--d" as string]: i * 70 }}
              className={`group relative flex flex-col-reverse justify-between overflow-hidden rounded-[24px] p-5 transition-transform duration-500 hover:-translate-y-1 md:p-7 ${
                i === 0
                  ? "col-span-2 bg-accent text-ink md:row-span-2"
                  : i === p.stats.length - 1 && p.stats.length % 2 === 0
                    ? "col-span-2 border border-line bg-surface md:col-span-4 md:flex-row-reverse md:items-center md:justify-end md:gap-6"
                    : "border border-line bg-surface"
              }`}
            >
              <dt className={`mt-3 font-medium ${i === 0 ? "text-lg text-ink/75" : "text-sm text-fg-2"}`}>{s.label}</dt>
              <dd className={`font-[family-name:var(--ff-display)] font-semibold leading-[0.85] tracking-[-0.03em] ${i === 0 ? "text-[clamp(4.6rem,14vw,12rem)]" : "text-[clamp(2.4rem,4vw,3.6rem)]"}`}>
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              {i === 0 && <span className="absolute right-6 top-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink/60">By the numbers</span>}
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap border-t border-line py-10 md:py-24">
        <SectionHead label="Experience" lines={["Four roles,", <span key="b" className="serif">one direction.</span>]} />
        <ScrollFill className="relative mt-6 md:mt-14">
          {/* rail: fills with lime on scroll */}
          <li role="presentation" aria-hidden className="journey-rail absolute bottom-6 left-[6px] top-3 w-[3px] rounded-full md:left-[calc(25%+6px)]" />
          {exp.map((e) => {
            const current = !e.end;
            return (
              <li key={e.company + e.start} className="relative group/job grid gap-2.5 pb-6 pl-7 md:grid-cols-[25%_1fr] md:gap-0 md:pl-0 md:pb-14" data-reveal>
                <div className="md:pr-12 md:pt-1 md:text-right">
                  <p className="t-label text-fg-3">
                    {formatMonth(e.start)} — {formatMonth(e.end)}
                  </p>
                  {current && <span className="mt-2 inline-flex rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-lime">Now</span>}
                </div>
                <span aria-hidden className="journey-dot absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full md:left-[25%]" />
                <div className="journey-card rounded-[22px] border border-line bg-bg-2 p-4 md:ml-12 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-[family-name:var(--ff-display)] text-[clamp(1.3rem,2.2vw,2rem)] font-semibold tracking-[-0.01em]">{e.company}</h3>
                    <p className="text-sm text-fg-3">{e.type}</p>
                  </div>
                  <p className="mt-1 text-lime">{e.role}</p>
                  <ul className="mt-3 space-y-2 text-fg-2 max-md:text-[0.95rem] max-md:leading-snug md:mt-5 md:space-y-2.5">
                    {e.points.map((pt, k) => (
                      <li key={pt.slice(0, 24)} className={k > 2 ? "hidden gap-3 group-has-[:checked]/job:flex md:flex" : "flex gap-3"}>
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {/* phones: three points, the rest on tap */}
                  {e.points.length > 3 && (
                    <label className="mt-3 inline-flex min-h-9 cursor-pointer items-center text-sm font-semibold text-lime group-has-[:checked]/job:hidden md:hidden">
                      <input type="checkbox" className="sr-only" /> Show all points ↓
                    </label>
                  )}
                </div>
              </li>
            );
          })}
        </ScrollFill>
      </section>

      <section className="wrap border-t border-line py-10 md:py-24">
        <SectionHead label="Toolkit" lines={["Tools I use", <span key="b" className="serif">every day.</span>]} />
        <div className="mt-6 space-y-5 md:mt-14 md:space-y-8">
          {caps.tools.map((g, gi) => (
            <div key={g.group} className="grid gap-2.5 md:gap-4 md:grid-cols-[160px_1fr] md:items-center" data-reveal style={{ ["--d" as string]: gi * 80 }}>
              <p className="t-label flex items-center gap-2 text-fg-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {g.group}
              </p>
              <ul className="flex flex-wrap gap-2 md:grid md:grid-cols-4 md:gap-3 xl:grid-cols-8">
                {g.items.map((t) => (
                  <li key={t} className="group flex items-center gap-2 rounded-[14px] border border-line bg-surface py-1.5 pl-1.5 pr-3 text-center max-md:[&>:first-child]:scale-90 md:h-[108px] md:flex-col md:justify-center md:gap-2.5 md:rounded-[20px] md:px-2 md:py-0 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.34,1.6,0.5,1)] hover:-translate-y-1.5 hover:rotate-[-2deg] hover:border-lime/60 hover:bg-surface-2">
                    <ToolLogo name={t} tile size={38} />
                    <span className="text-[13px] font-semibold text-fg-2 group-hover:text-fg">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap grid gap-7 border-t border-line py-16 md:grid-cols-2 md:gap-6 md:py-24">
        <div>
          <h2 className="t-label text-fg-3">Education</h2>
          {edu.education.map((e) => (
            <div key={e.degree} className="mt-3 flex items-center gap-4 rounded-[24px] border border-line bg-surface p-4 md:mt-6 md:gap-5 md:p-7" data-reveal>
              <span className="grid h-14 w-14 md:h-[72px] md:w-[72px] shrink-0 place-items-center rounded-full bg-white p-2.5 shadow-[var(--shadow)]">
                <Image src="/media/logos/uaf.webp" alt="University of Agriculture, Faisalabad emblem" width={56} height={63} className="h-auto w-full" />
              </span>
              <div>
                <p className="font-[family-name:var(--ff-display)] text-[1.15rem] font-semibold leading-tight md:text-[1.4rem]">{e.degree}</p>
                <p className="mt-1 text-fg-2">{e.school}</p>
                <p className="t-label mt-2 text-fg-3">
                  {formatMonth(e.start)} — {formatMonth(e.end)}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div>
          <h2 className="t-label text-fg-3">Certifications</h2>
          <ul className="mt-3 space-y-3 md:mt-6 md:space-y-4">
            {edu.certifications.map((c) => (
              <li key={c.name} className="group relative flex items-start gap-4 rounded-[24px] border border-line bg-surface p-4 transition-colors has-[a]:hover:border-lime/60 md:gap-5 md:p-7" data-reveal>
                <span className="grid h-14 w-14 md:h-[72px] md:w-[72px] shrink-0 place-items-center rounded-full bg-[#f0eee6] text-[#d97757] shadow-[var(--shadow)]">
                  <ToolLogo name={/code/i.test(c.name) ? "Claude Code" : "Claude"} size={34} />
                </span>
                <div>
                  <p className="font-[family-name:var(--ff-display)] text-[1.15rem] font-semibold leading-tight md:text-[1.4rem]">{c.name}</p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-fg-2">
                    <ToolLogo name="Anthropic" size={14} className="text-fg" />
                    {c.issuer} · {c.year}
                  </p>
                  <p className="mt-2 text-fg-2">{c.detail}</p>
                  {c.url && (
                    // the link covers the whole card
                    <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${c.name} (opens in a new tab)`} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent after:absolute after:inset-0 after:rounded-[24px]">
                      View certificate <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
