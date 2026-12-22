"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import VideoTile from "./VideoTile";
import Theatre from "./Theatre";
import type { Video } from "@/lib/content";

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(videos.map((v) => v.category)))], [videos]);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? videos : videos.filter((v) => v.category === cat);
  const params = useSearchParams();
  const router = useRouter();
  const open = params.get("v");
  const idx = open ? list.findIndex((v) => v.id === open) : -1;

  const setOpen = (id: string | null) => {
    const u = new URL(window.location.href);
    if (id) u.searchParams.set("v", id);
    else u.searchParams.delete("v");
    router.replace(u.pathname + u.search, { scroll: false });
  };

  useEffect(() => {
    if (open && idx < 0 && cat !== "All") setCat("All");
  }, [open, idx, cat]);

  return (
    <>
      <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)]" role="group" aria-label="Filter videos">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${cat === c ? "bg-accent text-ink" : "bg-fg/[0.06] text-fg-2 hover:bg-fg/[0.12] hover:text-fg"}`}
          >
            {c} <sup className="opacity-60">{c === "All" ? videos.length : videos.filter((v) => v.category === c).length}</sup>
          </button>
        ))}
      </div>

      {/* Masonry: tiles fly in from alternating sides with a slight tilt. */}
      <div key={cat} className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {list.map((v, i) => (
          <div
            key={v.id}
            className="sd-tile break-inside-avoid"
            data-reveal
            style={{ ["--dx" as string]: `${i % 2 ? 60 : -60}px`, ["--rot" as string]: `${i % 2 ? 3 : -3}deg`, ["--d" as string]: (i % 4) * 60 }}
          >
            <VideoTile v={v} onOpen={() => setOpen(v.id)} />
          </div>
        ))}
      </div>

      {idx >= 0 && <Theatre list={list} index={idx} onClose={() => setOpen(null)} onIndex={(i) => setOpen(list[i].id)} />}
    </>
  );
}
