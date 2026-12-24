import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import WorkGallery from "./WorkGallery";
import type { Project } from "@/lib/content";

/** Featured projects as a sideways, scroll-driven gallery of live sites (see WorkGallery). */
export default function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section className="relative z-10 py-10 lg:py-0" aria-labelledby="work-title">
      <WorkGallery
        intro={
          <SectionHead
            index="01"
            label="Selected projects"
            lines={[<span key="a" id="work-title">Work that shipped,</span>, <span key="b" className="serif">for real brands.</span>]}
            aside={
              <Link href="/work" className="btn btn-ghost">
                All {total} projects <span aria-hidden>→</span>
              </Link>
            }
          />
        }
        items={projects.map((p) => ({
          slug: p.slug,
          name: p.name,
          type: p.type,
          region: p.region,
          accent: p.accent,
          services: p.services,
          desk: p.screenshots.desktop[0] ?? null,
          deskVideo: p.live?.desktop ?? null,
          mob: p.screenshots.mobile[0] ?? null,
          mobVideo: p.live?.mobile ?? null,
        }))}
      />
    </section>
  );
}
