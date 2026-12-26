"use client";

import { useState } from "react";
import VideoTile from "./VideoTile";
import Theatre from "./Theatre";
import type { Video } from "@/lib/content";

/** Website walkthroughs on a project page: they play right here, not on Motion. */
export default function ProjectVideos({ videos }: { videos: Omit<Video, "tabs">[] }) {
  const [open, setOpen] = useState(-1);
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {videos.map((v, i) => (
          <VideoTile key={v.id} v={v} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {open >= 0 && <Theatre list={videos} index={open} onClose={() => setOpen(-1)} onIndex={setOpen} />}
    </>
  );
}
