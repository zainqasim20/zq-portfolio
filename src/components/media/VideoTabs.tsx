"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import WallTile, { RATIO } from "./WallTile";
import Theatre from "./Theatre";
import TabShape from "./TabShape";
import type { MotionTab, Video } from "@/lib/content";

/**
 * Motion page: one tab per kind of video (content/motion-tabs.json) and a
 * separate size switch that works with every tab. A video sits in every tab
 * named in its `tabs`; its size comes from `aspect`. Tab, size and open video
 * are in the URL (?tab=3d-animation&size=vertical&v=id), so each can be shared.
 * The videos are a wall from edge to edge: every row has one height, whatever
 * the video sizes, and the ones on screen play by themselves (Zain, 2026-12-29).
 * No numbers of videos anywhere. Long tabs open in batches, so the page stays short and quick with any number
 * of videos. Nothing to show yet = it says so instead of showing an empty grid.
 */
const SIZES: { id: string; label: string; ratio?: string; aspects?: Video["aspect"][]; box?: string }[] = [
  { id: "all", label: "All sizes" },
  { id: "vertical", label: "Vertical", ratio: "9:16", aspects: ["9:16", "4:5"], box: "h-4 w-[9px]" },
  { id: "wide", label: "Wide", ratio: "16:9", aspects: ["16:9"], box: "h-[9px] w-4" },
];

/** Videos per batch. */
const BATCH = 24;

export default function VideoTabs({ tabs, videos }: { tabs: MotionTab[]; videos: Video[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const bar = useRef<HTMLDivElement>(null);
  const all: MotionTab = { id: "all", label: "All videos", shape: "play", text: "Everything in one place. Pick a style to see only that kind." };
  const list = [all, ...tabs];
  const size = SIZES.find((s) => s.id === params.get("size")) ?? SIZES[0];
  const inTab = (id: string) => videos.filter((v) => (id === "all" || v.tabs.includes(id)) && (!size.aspects || size.aspects.includes(v.aspect)));
  const tab = list.find((t) => t.id === params.get("tab")) ?? all;
  const shown = inTab(tab.id);

  const panel = tab.id + size.id;
  const [more, setMore] = useState({ panel, n: 1 });
  const batches = Math.min(more.panel === panel ? more.n : 1, Math.ceil(shown.length / BATCH));

  const open = params.get("v");
  const theatre = shown.some((v) => v.id === open) ? shown : videos;
  const idx = open ? theatre.findIndex((v) => v.id === open) : -1;

  const set = (key: "tab" | "size" | "v", value: string | null) => {
    const u = new URL(window.location.href);
    if (value) u.searchParams.set(key, value);
    else u.searchParams.delete(key);
    router.replace(u.pathname + u.search, { scroll: false });
  };
  const pick = (i: number, focus = false) => {
    const t = list[(i + list.length) % list.length];
    set("tab", t.id === "all" ? null : t.id);
    if (focus) bar.current?.querySelector<HTMLElement>(`#tab-${t.id}`)?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to, true);
  };

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div ref={bar} role="tablist" aria-label="Kinds of video" className="flex flex-wrap gap-1.5 md:gap-2">
        {list.map((t, i) => {
          const on = t.id === tab.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="video-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-[0.82rem] font-semibold transition-colors duration-300 md:px-5 md:text-base ${on ? "bg-accent text-ink" : "bg-fg/[0.06] text-fg-2 hover:bg-fg/[0.12] hover:text-fg"}`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

        <div role="group" aria-label="Video size" className="flex w-full rounded-full border border-line p-1 sm:w-fit">
          {SIZES.map((s) => {
            const on = s.id === size.id;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => set("size", s.id === "all" ? null : s.id)}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors duration-300 sm:flex-none sm:px-4 ${on ? "bg-fg text-bg" : "text-fg-2 hover:text-fg"}`}
              >
                {s.box && <span aria-hidden className={`rounded-[2px] border-2 border-current ${s.box}`} />}
                {s.label}
                {s.ratio && <span className="hidden text-xs opacity-60 sm:inline">{s.ratio}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div key={panel} id="video-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="tab-panel mt-8 md:mt-10">
        <p className="t-lead max-w-[60ch] text-fg-2">{tab.text}</p>

        <div className="mt-6 md:mt-8">
          {shown.length ? (
            <>
              {/* each batch is its own block, so opening the next one never moves the videos above */}
              {Array.from({ length: batches }, (_, k) => {
                const part = shown.slice(k * BATCH, (k + 1) * BATCH);
                return (
                  // one or two tall videos alone would be blown up to fill the row, so the rest stays free
                  <div key={k} className="video-wall" data-loose={part.reduce((sum, v) => sum + RATIO[v.aspect], 0) < 1.7 || undefined}>
                    {part.map((v) => (
                      <WallTile key={v.id} v={v} onOpen={() => set("v", v.id)} />
                    ))}
                  </div>
                );
              })}
              {shown.length > batches * BATCH && (
                <button type="button" onClick={() => setMore({ panel, n: batches + 1 })} className="btn btn-primary mx-auto mt-4 flex">
                  Show more videos <span aria-hidden>↓</span>
                </button>
              )}
            </>
          ) : (
            <div className="flex min-h-[320px] flex-col justify-between gap-10 rounded-[24px] border border-line bg-bg-2 p-6 md:min-h-[400px] md:p-10">
              <TabShape kind={tab.shape} />
              <div className="flex flex-wrap items-end justify-between gap-5">
                <p className="max-w-[24ch] font-[family-name:var(--ff-display)] text-xl font-semibold leading-tight md:text-2xl">{size.aspects ? `${size.label} videos are coming here soon.` : "New videos are coming here soon."}</p>
                <Link href="/contact" className="btn btn-primary">
                  Ask for one <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {idx >= 0 && <Theatre list={theatre} index={idx} onClose={() => set("v", null)} onIndex={(i) => set("v", theatre[i].id)} />}
    </>
  );
}
