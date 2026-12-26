"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { stageColor } from "@/lib/stage-color";
import { BrandPlate, BrowserFrame, PhoneFrame } from "./Devices";

export type ArchiveItem = {
  slug: string;
  name: string;
  type: string;
  region: string | null;
  summary: string;
  accent: string;
  categories: string[];
  cover: string | null;
  mobile: string | null;
  url: string | null;
  /** Screen recordings of the live site; both play by themselves while on screen. */
  live: string | null;
  liveMobile: string | null;
};

/**
 * One project: a stage in the project's own colour with the real site playing
 * in real device mockups, name underneath. Rows alternate wide (browser +
 * phone) and narrow (one big phone); on small screens all show both.
 */
function Tile({ p, wide, full }: { p: ArchiveItem; wide: boolean; full: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="work-tile group" data-cursor="View">
      <div className="work-stage" data-wide={wide || full} style={{ ["--accent-p" as string]: stageColor(p.accent) }}>
        {p.cover ? (
          <>
            <div className="work-desk">
              <BrowserFrame src={p.cover} video={p.live} alt={`${p.name} website`} url={p.url} sizes="(min-width:1024px) 45vw, 80vw" />
            </div>
            {p.mobile && (
              <div className="work-phone">
                <PhoneFrame src={p.mobile} video={p.liveMobile} alt={`${p.name} on mobile`} sizes="(min-width:1024px) 16vw, 24vw" />
              </div>
            )}
          </>
        ) : (
          <p className="work-words">{p.summary}</p>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-[family-name:var(--ff-display)] text-[clamp(1.6rem,2.4vw,2.4rem)] font-semibold leading-none tracking-[-0.02em] transition-colors group-hover:text-lime">{p.name}</h2>
          <p className="mt-2.5 text-fg-2">{[p.type, p.region].filter(Boolean).join(" · ")}</p>
        </div>
        <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-lg text-ink transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
    </Link>
  );
}

export default function WorkArchive({ items, categories }: { items: ArchiveItem[]; categories: readonly string[] }) {
  const [cat, setCat] = useState("All Work");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [hover, setHover] = useState<ArchiveItem | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const cats = ["All Work", ...categories.filter((c) => items.some((i) => i.categories.includes(c)))];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter(
      (i) =>
        (cat === "All Work" || i.categories.includes(cat)) &&
        (!s || [i.name, i.type, i.summary, i.region ?? "", ...i.categories].join(" ").toLowerCase().includes(s)),
    );
  }, [items, cat, q]);

  const movePreview = (e: React.PointerEvent) => {
    if (!preview.current) return;
    preview.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 120}px, 0)`;
  };

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6">
        <div className="no-scrollbar -mx-[var(--gutter)] flex min-w-0 gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Filter by category">
          {cats.map((c) => {
            const n = c === "All Work" ? items.length : items.filter((i) => i.categories.includes(c)).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  cat === c ? "bg-accent text-ink" : "bg-white/[0.06] text-fg-2 hover:bg-white/[0.12] hover:text-fg"
                }`}
              >
                {c} <sup className="ml-0.5 text-[0.65em] opacity-60">{n}</sup>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects"
              className="h-11 w-full rounded-full border border-line-strong bg-transparent px-5 text-sm placeholder:text-fg-3 focus:border-fg focus:outline-none"
            />
          </label>
          <div className="flex rounded-full border border-line-strong p-1" role="group" aria-label="Layout">
            {(["grid", "list"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={view === m}
                onClick={() => setView(m)}
                className={`rounded-full px-3 py-1.5 text-sm capitalize transition-colors ${view === m ? "bg-fg text-bg" : "text-fg-2 hover:text-fg"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="t-label mt-6 text-fg-3" aria-live="polite">
        {list.length} project{list.length === 1 ? "" : "s"}
      </p>

      {list.length === 0 && <p className="mt-16 text-fg-2">No projects match that search. Try another word or category.</p>}

      {view === "grid" ? (
        <ul className="mt-8 grid gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-y-16">
          {list.map((p, i) => {
            const wide = i % 4 === 0 || i % 4 === 3;
            const full = i === list.length - 1 && i % 2 === 0;
            return (
              <li key={p.slug} className={`[animation:page-in_.6s_var(--ease-out)_both] ${full ? "lg:col-span-12" : wide ? "lg:col-span-7" : "lg:col-span-5"}`} style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}>
                <Tile p={p} wide={wide} full={full} />
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="mt-8 border-t border-line" onPointerMove={movePreview} onPointerLeave={() => setHover(null)}>
          {list.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid-12 items-baseline gap-y-1 border-b border-line py-6 transition-colors hover:bg-bg-2"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p)}
                onFocus={() => setHover(null)}
              >
                <span className="t-label col-span-2 text-fg-3 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3 col-span-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:col-span-5">{p.name}</span>
                <span className="col-span-12 text-fg-2 md:col-span-3">{p.type}</span>
                <span className="t-label col-span-12 text-fg-3 md:col-span-3 md:text-right">{p.categories.slice(0, 2).join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Floating preview for list view (desktop) */}
      <div ref={preview} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[340px] lg:block">
        <div className={`transition-[opacity,transform] duration-300 ${hover && view === "list" ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
          {hover && (hover.cover ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-white/10 shadow-2xl">
              <Image quality={90} src={hover.cover} alt="" fill sizes="340px" className="object-cover object-top" />
            </div>
          ) : (
            <BrandPlate name={hover.name} accent={hover.accent} />
          ))}
        </div>
      </div>
    </div>
  );
}
