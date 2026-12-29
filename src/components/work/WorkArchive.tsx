"use client";

import { useState } from "react";
import ProjectTile, { type TileProject } from "./ProjectTile";

export type ArchiveItem = TileProject & { groups: string[] };

/** All projects with a few simple tabs (WORK_TABS in lib/content.ts). No search, no list view (Zain, 2026-12-29). */
export default function WorkArchive({ items, tabs }: { items: ArchiveItem[]; tabs: string[] }) {
  const [tab, setTab] = useState("All");
  const list = tab === "All" ? items : items.filter((i) => i.groups.includes(tab));

  return (
    <div>
      <div className="grid grid-cols-2 gap-1.5 rounded-[26px] border border-line-strong p-1.5 sm:inline-flex sm:rounded-full" role="group" aria-label="Kind of project">
        {["All", ...tabs].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`min-h-[44px] md:min-h-[48px] whitespace-nowrap rounded-full px-4 text-[0.95rem] font-semibold transition-colors duration-300 sm:px-7 ${tab === t ? "bg-accent text-ink" : "text-fg-2 hover:text-fg"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} projects
      </p>

      <ul key={tab} className="work-grid mt-5 grid gap-x-6 gap-y-12 md:mt-8 lg:grid-cols-2 lg:gap-y-16">
        {list.map((p, i) => (
          // An odd count opens with one full-width project, so no row is ever left half empty.
          <li key={p.slug} className={`[animation:page-in_.6s_var(--ease-out)_backwards] ${i === 0 && list.length % 2 ? "work-lead lg:col-span-2" : ""}`} style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}>
            <ProjectTile p={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
