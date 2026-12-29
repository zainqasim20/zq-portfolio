import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import WorkArchive, { type ArchiveItem } from "@/components/work/WorkArchive";
import { WORK_TABS, getProjects, toTile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Web, Product & Motion Design Projects",
  description: "Product design, websites, e-commerce, AI automation and motion work by Zain Qasim for brands in Pakistan, the UAE, Saudi Arabia and the UK.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const items: ArchiveItem[] = getProjects().map((p) => ({
    ...toTile(p),
    groups: Object.keys(WORK_TABS).filter((t) => WORK_TABS[t].some((c) => p.categories.includes(c))),
  }));
  return (
    <div className="page-enter">
      <PageHero
        label={`Work · ${items.length} projects`}
        lines={["Every project,", <span key="b" className="serif">in one place.</span>]}
        intro={<>Work I have already done for real brands. Each one opens a case study with what I actually did. Need something made? <Link href="/services" className="link-u text-fg">See my services →</Link></>}
      />
      <section className="wrap pb-10 md:pb-24">
        <WorkArchive items={items} tabs={Object.keys(WORK_TABS)} />
      </section>
    </div>
  );
}
