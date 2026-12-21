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

  // Group by brand for an editorial layout.
  const groups = useMemo(() => {
    const m = new Map<string, Video[]>();
    list.forEach((v) => m.set(v.brand, [...(m.get(v.brand) ?? []), v]));
    return [...m.entries()];
  }, [list]);

  useEffect(() => {
    if (open && idx < 0 && cat !== "All") setCat("All");
  }, [open, idx, cat]);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === c ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg hover:text-fg"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-14 space-y-20">
        {groups.map(([brand, vs]) => (
          <section key={brand} aria-label={brand}>
            <div className="mb-6 flex items-baseline justify-between border-b border-line pb-4">
              <h2 className="t-h3">{brand}</h2>
              <span className="t-label text-fg-3">{vs.length} video{vs.length > 1 ? "s" : ""}</span>
            </div>
            <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-3 lg:grid-cols-4">
              {vs.map((v) => (
                <div key={v.id} className={v.aspect === "16:9" ? "col-span-2" : ""} data-reveal>
                  <VideoTile v={v} onOpen={() => setOpen(v.id)} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {idx >= 0 && <Theatre list={list} index={idx} onClose={() => setOpen(null)} onIndex={(i) => setOpen(list[i].id)} />}
    </>
  );
}
