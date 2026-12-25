import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import type { Project } from "@/lib/content";

/**
 * Featured projects: one big lead project (story + live browser + live phone),
 * then three smaller ones side by side. Plain page scroll, and nothing is
 * hidden behind a hover: name, type and "View case study" always show.
 */
function Cta() {
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-ink">
      View case study <span aria-hidden>→</span>
    </span>
  );
}

function Screen({ p, sizes }: { p: Project; sizes: string }) {
  const desk = p.screenshots.desktop[0];
  return desk ? <BrowserFrame src={desk} video={p.live?.desktop} alt="" url={p.url} sizes={sizes} /> : <BrandPlate name={p.name} accent={p.accent} />;
}

const meta = (p: Project) => [p.type, p.region].filter(Boolean).join(" · ");
const card = "relative overflow-hidden rounded-[28px] border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;
  const mob = lead.screenshots.mobile[0];

  return (
    <section className="relative z-10 py-14 md:py-20" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Selected projects"
          lines={[<span key="a" id="work-title">Work that shipped,</span>, <span key="b" className="serif">for real brands.</span>]}
          aside={
            <Link href="/work" className="btn btn-ghost">
              All {total} projects <span aria-hidden>→</span>
            </Link>
          }
        />

        {/* lead project */}
        <Link href={`/work/${lead.slug}`} className={`${card} mt-10 grid md:mt-14 lg:grid-cols-[0.72fr_1.28fr]`} data-reveal>
          <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(60% 90% at 100% 100%, ${lead.accent}40, transparent 70%)` }} />
          <div className="relative flex flex-col justify-center p-6 md:p-10">
            <p className="text-sm text-fg-3">{meta(lead)}</p>
            <h3 className="mt-3 font-[family-name:var(--ff-display)] text-[clamp(2.1rem,3.6vw,3.6rem)] font-semibold leading-[0.96] tracking-[-0.02em]">{lead.name}</h3>
            <p className="mt-5 max-w-[42ch] leading-relaxed text-fg-2">{lead.summary}</p>
            <ul className="mb-8 mt-6 flex flex-wrap gap-1.5">
              {lead.services.slice(0, 4).map((s) => (
                <li key={s} className="rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold text-fg-2">
                  {s}
                </li>
              ))}
            </ul>
            <Cta />
          </div>
          <div aria-hidden className="relative px-6 pb-8 md:px-10 md:pb-12 lg:py-10 lg:pl-0">
            <div className="relative lg:pr-[7%]">
              <Screen p={lead} sizes="(min-width:1024px) 55vw, 90vw" />
              {mob && (
                <div className="absolute -bottom-[5%] right-0 w-[21%]">
                  <PhoneFrame src={mob} video={lead.live?.mobile} alt="" sizes="(min-width:1024px) 12vw, 20vw" />
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* the other three */}
        <ul className="mt-4 grid gap-4 md:mt-5 md:grid-cols-3 md:gap-5">
          {rest.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--d" as string]: i * 80 }}>
              <Link href={`/work/${p.slug}`} className={`${card} flex h-full flex-col`}>
                <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(90% 55% at 50% 0%, ${p.accent}38, transparent 75%)` }} />
                <div aria-hidden className="relative p-4 pb-0 md:p-5 md:pb-0">
                  <Screen p={p} sizes="(min-width:768px) 32vw, 90vw" />
                </div>
                <div className="relative flex flex-1 flex-col p-6">
                  <p className="text-sm text-fg-3">{meta(p)}</p>
                  <h3 className="mb-6 mt-2 font-[family-name:var(--ff-display)] text-[clamp(1.5rem,2vw,2rem)] font-semibold leading-[1.05]">{p.name}</h3>
                  <div className="mt-auto">
                    <Cta />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
