import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SplitLines from "@/components/motion/SplitLines";
import { BrandPlate, BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import ProjectVideos from "@/components/media/ProjectVideos";
import { getProject, getProjects, getServices } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.type}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} — Zain Qasim`, description: p.summary, images: p.cover ? [p.cover] : undefined },
  };
}

type SiteMeta = { capturedAt: string; colors: string[]; fonts: string[] };
function siteMeta(slug: string): SiteMeta | null {
  const f = path.join(process.cwd(), "assets/screenshots", slug, "meta.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}

function Row({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`grid-12 gap-y-3 border-t border-line py-6 md:gap-y-4 md:py-14 ${className}`}>
      <h2 className="t-label col-span-12 text-fg-3 md:col-span-3" data-reveal>
        {label}
      </h2>
      <div className="col-span-12 md:col-span-9" data-reveal style={{ ["--d" as string]: 100 }}>
        {children}
      </div>
    </div>
  );
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const all = getProjects();
  const i = all.findIndex((x) => x.slug === p.slug);
  const next = all[(i + 1) % all.length];
  const related = all.filter((x) => x.slug !== p.slug && x.categories.some((c) => p.categories.includes(c))).slice(0, 3);
  const services = getServices().filter((s) => s.work.some((w) => w.slug === p.slug));
  const meta = siteMeta(p.slug);
  const desk = p.screenshots.desktop;
  const mob = p.screenshots.mobile;
  const host = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: p.summary,
    url: `${SITE_URL}/work/${p.slug}`,
    creator: { "@type": "Person", name: "Zain Qasim" },
    ...(p.cover ? { image: `${SITE_URL}${p.cover}` } : {}),
    keywords: p.categories.join(", "),
  };

  return (
    <article className="page-enter" style={{ ["--accent" as string]: p.accent }}>
      {/* Cover */}
      <header className="hero-load relative overflow-hidden pt-[calc(var(--header-h)+14px)] md:pt-[calc(var(--header-h)+4vh)]">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 60% at 80% 0%, ${p.accent}30, transparent 70%)` }} />
        <div className="wrap relative">
          <Link href="/work" className="t-label link-u text-fg-3 hover:text-fg" data-reveal>
            ← All projects
          </Link>
          <p className="t-label mt-4 text-fg-2 md:mt-6" data-reveal>
            <span style={{ color: p.accent }}>●</span> {p.type}
            {p.region ? ` · ${p.region}` : ""} · {p.industry}
          </p>
          <SplitLines as="h1" lines={[p.name]} className="t-display mt-4" />
          <div className="grid-12 mt-4 gap-y-5 md:mt-8 md:gap-y-8">
            <p className="t-lead col-span-12 text-fg-2 md:col-span-7" data-reveal>
              {p.summary}
            </p>
            <dl className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:gap-6 md:col-span-4 md:col-start-9" data-reveal style={{ ["--d" as string]: 120 }}>
              <div>
                <dt className="t-label text-fg-3">My role</dt>
                <dd className="mt-2">{p.role}</dd>
              </div>
              <div>
                <dt className="t-label text-fg-3">Discipline</dt>
                <dd className="mt-2">{p.categories.join(", ")}</dd>
              </div>
              {host && (
                <div className="col-span-2">
                  <dt className="t-label text-fg-3">Live site</dt>
                  <dd className="mt-2">
                    <a href={p.url!} target="_blank" rel="noopener noreferrer" className="link-u">
                      {host} ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="wrap relative mt-6 md:mt-10">
          <div className="clip-reveal relative rounded-[20px] border border-line p-[4%]" style={{ background: `linear-gradient(160deg, ${p.accent}38, #0f0f0f 60%)` }}>
            {desk[0] ? (
              <div className="flex items-end gap-[3.5%]">
                <div className="min-w-0 flex-1">
                  <BrowserFrame src={desk[0]} video={p.live?.desktop} alt={`${p.name} homepage on desktop`} url={p.url} priority sizes="72vw" />
                </div>
                {mob[0] && <PhoneFrame src={mob[0]} video={p.live?.mobile} alt={`${p.name} homepage on mobile`} className="w-[22%] shrink-0" sizes="22vw" />}
              </div>
            ) : (
              <BrandPlate name={p.name} accent={p.accent} label={p.type} />
            )}
          </div>
          {p.live && <p className="t-label mt-3 text-fg-3">Recorded from the live site on {p.live.recordedAt}. Updated automatically when the site changes.</p>}
        </div>
      </header>

      <div className="wrap mt-6 md:mt-14">
        <Row label="Overview" className="max-md:hidden">
          <p className="t-h3 max-w-[38ch]">{p.summary}</p>
        </Row>

        <Row label="What I did">
          <ul className="space-y-4">
            {p.contribution.map((c, k) => (
              <li key={k} className="flex gap-5 text-lg">
                <span className="t-label pt-1.5 text-fg-3">{String(k + 1).padStart(2, "0")}</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2 md:mt-10">
            {p.services.map((s) => (
              <li key={s} className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-2">
                {s}
              </li>
            ))}
          </ul>
        </Row>

        {services.length > 0 && (
          <Row label="Need something like this?">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="link-u t-h3">
                    {s.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </Row>
        )}

        {meta && meta.colors.length > 0 && (
          <Row label="Brand on the live site">
            <div className="flex gap-2 md:flex-wrap md:gap-3">
              {meta.colors.slice(0, 5).map((c) => (
                <div key={c} className="min-w-0 flex-1 md:w-28 md:flex-none">
                  <div className="aspect-square rounded-[10px] border border-white/10" style={{ background: c }} />
                  <p className="t-label mt-2 text-fg-2 max-md:text-[9px] max-md:tracking-normal">{c}</p>
                </div>
              ))}
            </div>
            {meta.fonts.length > 0 && <p className="mt-3 text-fg-2 md:mt-6">Typefaces in use: {meta.fonts.join(", ")}.</p>}
          </Row>
        )}

        {desk.length > 1 && (
          <Row label="Desktop experience">
            <div className="grid gap-6 md:grid-cols-2">
              {desk.slice(1).map((s, k) => (
                <BrowserFrame key={s} src={s} alt={`${p.name}, inner page ${k + 1}`} url={p.url} sizes="(min-width:768px) 36vw, 92vw" />
              ))}
            </div>
          </Row>
        )}

        {mob.length > 0 && (
          <Row label="Mobile experience">
            <div className="grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:gap-10">
              {p.live?.mobile && <PhoneFrame src={mob[0]} video={p.live?.mobile} alt={`${p.name} live on a phone`} className="sm:w-[240px]" sizes="240px" />}
              {mob.map((s) => (
                <PhoneFrame key={s} src={s} alt={`${p.name} on a phone`} className="sm:w-[240px]" sizes="240px" />
              ))}
            </div>
          </Row>
        )}

        {p.videos.length > 0 && (
          <Row label="Video">
            <ProjectVideos
              videos={p.videos.map((v, k) => ({ id: `${p.slug}-${k}`, title: v.title, brand: p.name, category: p.type, aspect: v.aspect, src: v.src, poster: v.poster ?? p.cover ?? "", preview: v.preview, kind: v.kind }))}
            />
          </Row>
        )}

        {p.outcomes.length > 0 && (
          <Row label="Outcomes">
            <ul className="space-y-3 text-lg">
              {p.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </Row>
        )}

        {meta && (
          <p className="border-t border-line py-6 text-sm text-fg-3">
            Screenshots captured from the live site on {new Date(meta.capturedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Live sites change over time, so some
            content may differ from the version I worked on.
          </p>
        )}
      </div>

      {related.length > 0 && (
        <section className="wrap border-t border-line py-10 md:py-14" aria-label="Related projects">
          <h2 className="t-label text-fg-3">Related projects</h2>
          <ul className="mt-3 grid gap-3 md:mt-6 md:gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/work/${r.slug}`} className="group block">
                  <p className="text-lg font-medium group-hover:text-lime">{r.name}</p>
                  <p className="text-sm text-fg-2">{r.type}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Next project */}
      <Link href={`/work/${next.slug}`} className="group relative block overflow-hidden border-t border-line" data-cursor="Next">
        <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(60% 80% at 50% 100%, ${next.accent}40, transparent 70%)` }} />
        <div className="wrap relative py-10 md:py-24">
          <p className="t-label text-fg-3">Next project</p>
          <p className="t-display mt-4 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
            {next.name} <span className="text-lime">→</span>
          </p>
        </div>
      </Link>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
