import Hero from "@/components/home/Hero";
import Band from "@/components/home/Band";
import SelectedWork from "@/components/home/SelectedWork";
import Capabilities from "@/components/home/Capabilities";
import VideoStrip from "@/components/home/VideoStrip";
import ContactCTA from "@/components/home/ContactCTA";
import { getCapabilities, getProfile, getProjects, getVideos } from "@/lib/content";

/**
 * Short homepage: hero + numbers, a few featured projects, services, videos,
 * contact. Everything else has its own page (Projects, Motion, AI Lab, About).
 */
export default function Home() {
  const p = getProfile();
  const projects = getProjects();
  const featured = projects.filter((x) => x.featured).slice(0, 3);
  const videos = getVideos();

  return (
    <div className="relative z-[1]">
      <Hero p={p} hasShowreel={videos.some((v) => v.id === "showreel")} />
      <SelectedWork projects={featured} total={projects.length} />
      <Band />
      <Capabilities caps={getCapabilities()} projects={featured} videos={videos} />
      <VideoStrip videos={videos} />
      <ContactCTA p={p} />
    </div>
  );
}
