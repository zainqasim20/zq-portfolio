import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkArchive, { type ArchiveItem } from "@/components/work/WorkArchive";
import { CATEGORIES, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Product design, websites, e-commerce, AI automation and motion work by Zain Qasim for brands in Pakistan, the UAE, Saudi Arabia and the UK.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const items: ArchiveItem[] = getProjects().map((p) => ({
    slug: p.slug,
    name: p.name,
    type: p.type,
    region: p.region,
    summary: p.summary,
    accent: p.accent,
    stage: p.stage,
    embed: p.embed ?? false,
    categories: p.categories,
    cover: p.cover,
    mobile: p.screenshots.mobile[0] ?? null,
    url: p.url,
    live: p.live?.desktop ?? null,
    liveMobile: p.live?.mobile ?? null,
  }));
  return (
    <div className="page-enter">
      <PageHero
        label={`Work · ${items.length} projects`}
        lines={["Every project,", <span key="b" className="serif">in one place.</span>]}
        intro="Filter by discipline or search by name. Each project opens a case study that explains what I actually did."
      />
      <section className="wrap pb-16 md:pb-24">
        <WorkArchive items={items} categories={CATEGORIES} />
      </section>
    </div>
  );
}
