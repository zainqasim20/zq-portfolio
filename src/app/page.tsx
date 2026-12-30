import Hero from "@/components/home/Hero";
import Band from "@/components/home/Band";
import SelectedWork from "@/components/home/SelectedWork";
import Capabilities from "@/components/home/Capabilities";
import { getCapabilities, getProfile, getProjects, getServices, getVideos } from "@/lib/content";

/**
 * Short homepage: hero + numbers, a few featured projects, services, videos,
 * contact. Everything else has its own page (Projects, Services, Motion, About).
 */
export default function Home() {
  const p = getProfile();
  const projects = getProjects();
  const featured = projects.filter((x) => x.featured).slice(0, 4);
  const others = projects.filter((x) => !featured.includes(x) && x.screenshots.desktop[0]);

  return (
    <div className="relative z-[1]">
      <Hero p={p} projectCount={projects.length} />
      <SelectedWork projects={featured} others={others} total={projects.length} />
      <Band />
      <Capabilities caps={getCapabilities()} projects={featured} services={getServices()} clip={getVideos().find((v) => v.preview && v.tabs.includes("3d-animation"))} />
    </div>
  );
}
