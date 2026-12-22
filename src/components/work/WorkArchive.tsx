"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { BrandPlate } from "./Devices";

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
  /** Screen recording of the live site, played on hover. */
  live: string | null;
};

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
      <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center">
        <div className="no-scrollbar -mx-[var(--gutter)] flex min-w-0 gap-2 overflow-x-auto px-[var(--gutter)] lg:order-2 lg:mx-0 lg:flex-1 lg:px-0" role="group" aria-label="Filter by category">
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
        <div className="flex items-center gap-3 lg:order-1">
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
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {list.map((p, i) => (
            <li key={p.slug} className="[animation:page-in_.6s_var(--ease-out)_both]" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <Link
                href={`/work/${p.slug}`}
                onPointerEnter={(e) => {
                  const v = e.currentTarget.querySelector("video");
                  if (!v || e.pointerType !== "mouse") return;
                  if (!v.src) v.src = v.dataset.src ?? "";
                  v.play().catch(() => {});
                }}
                onPointerLeave={(e) => e.currentTarget.querySelector("video")?.pause()}
                className="group block overflow-hidden rounded-[22px] border border-line bg-surface transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-lime/40"
                data-cursor="View"
              >
                <div className="relative aspect-[16/10] overflow-hidden" style={{ background: `radial-gradient(120% 90% at 80% 0%, ${p.accent}55, transparent 60%), var(--surface)` }}>
                  {p.cover ? (
                    <Image quality={90} src={p.cover} alt={`${p.name} website`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
                  ) : null}
                  {p.cover && p.live ? (
                    <video
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden
                      data-src={p.live}
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  ) : !p.cover ? (
                    <div className="absolute inset-0 grid place-items-center p-6">
                      <span className="t-h2 text-center">{p.name}</span>
                    </div>
                  ) : null}
                  {p.mobile && (
                    <div className="absolute bottom-[-18%] right-[5%] w-[24%] overflow-hidden rounded-[14px] border-[3px] border-[#2c2c2e] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[14%]">
                      <div className="relative aspect-[390/844] bg-white">
                        <Image quality={90} src={p.mobile} alt="" fill sizes="120px" className="object-cover object-top" />
                      </div>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">{p.categories[0]}</span>
                  {p.region && <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">{p.region}</span>}
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h2 className="font-[family-name:var(--ff-display)] text-2xl leading-none transition-colors group-hover:text-lime">{p.name}</h2>
                    <p className="mt-2 truncate text-sm text-fg-2">{p.type}</p>
                  </div>
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-accent group-hover:text-ink">→</span>
                </div>
              </Link>
            </li>
          ))}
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
