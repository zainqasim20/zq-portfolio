"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import VideoTile from "./VideoTile";
import Theatre from "./Theatre";
import TabShape from "./TabShape";
import type { MotionTab, Video } from "@/lib/content";

/**
 * Motion page: one tab per kind of video (content/motion-tabs.json). A video
 * sits in every tab named in its `tabs`. The open tab and video are in the URL
 * (?tab=3d-animation&v=id), so each can be shared. A tab with no videos yet
 * says so instead of showing an empty grid.
 */
export default function VideoTabs({ tabs, videos }: { tabs: MotionTab[]; videos: Video[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const bar = useRef<HTMLDivElement>(null);
  const all: MotionTab = { id: "all", label: "All videos", shape: "play", text: "Everything in one place. Pick a tab to see one kind of video." };
  const list = [all, ...tabs];
  const inTab = (id: string) => (id === "all" ? videos : videos.filter((v) => v.tabs.includes(id)));
  const tab = list.find((t) => t.id === params.get("tab")) ?? all;
  const shown = inTab(tab.id);

  const open = params.get("v");
  const theatre = shown.some((v) => v.id === open) ? shown : videos;
  const idx = open ? theatre.findIndex((v) => v.id === open) : -1;

  const set = (key: "tab" | "v", value: string | null) => {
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
      <div ref={bar} role="tablist" aria-label="Kinds of video" className="flex flex-wrap gap-2">
        {list.map((t, i) => {
          const on = t.id === tab.id, n = inTab(t.id).length;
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
              className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-300 md:px-5 md:text-base ${on ? "bg-accent text-ink" : "bg-fg/[0.06] text-fg-2 hover:bg-fg/[0.12] hover:text-fg"}`}
            >
              {t.label}
              {n > 0 && <span className={`text-xs tabular-nums ${on ? "text-ink/60" : "text-fg-3"}`}>{n}</span>}
            </button>
          );
        })}
      </div>

      <div key={tab.id} id="video-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="tab-panel grid-12 mt-8 gap-y-8 md:mt-12">
        <div className="col-span-12 lg:col-span-4">
          <h3 className="t-h2">{tab.label}</h3>
          <p className="mt-3 max-w-[38ch] text-fg-2">{tab.text}</p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          {shown.length ? (
            <div className={shown.length < 3 ? "grid grid-cols-[repeat(auto-fit,minmax(0,380px))] gap-4" : "columns-2 gap-4 md:columns-3 [&>*]:mb-5"}>
              {shown.map((v) => (
                <div key={v.id} className="break-inside-avoid">
                  <VideoTile v={v} onOpen={() => set("v", v.id)} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col justify-between gap-10 rounded-[24px] border border-line bg-bg-2 p-6 md:min-h-[400px] md:p-10">
              <TabShape kind={tab.shape} />
              <div className="flex flex-wrap items-end justify-between gap-5">
                <p className="max-w-[24ch] font-[family-name:var(--ff-display)] text-xl font-semibold leading-tight md:text-2xl">New videos are coming here soon.</p>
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
