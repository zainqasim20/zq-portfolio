import SceneLayer from "@/components/three/SceneLayer";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Band from "@/components/home/Band";
import VideoStrip from "@/components/home/VideoStrip";
import SelectedWork from "@/components/home/SelectedWork";
import Capabilities from "@/components/home/Capabilities";
import AIPreview from "@/components/home/AIPreview";
import MotionPreview from "@/components/home/MotionPreview";
import { Achievements, Timeline, Tools } from "@/components/home/Proof";
import ContactCTA from "@/components/home/ContactCTA";
import { getCapabilities, getEducation, getExperience, getProfile, getProjects, getVideos } from "@/lib/content";

export default function Home() {
  const p = getProfile();
  const projects = getProjects();
  const featured = projects.filter((x) => x.featured).slice(0, 6);
  const videos = getVideos();
  const caps = getCapabilities();

  return (
    <>
      <SceneLayer />
      <div className="relative z-[1]">
        <Hero p={p} hasShowreel={videos.some((v) => v.id === "showreel")} />
        <Band />
        <Intro p={p} />
        <VideoStrip videos={videos} />
        <SelectedWork projects={featured} />
        <Capabilities caps={caps} />
        <AIPreview />
        <MotionPreview videos={videos} />
        <Achievements p={p} />
        <Timeline exp={getExperience()} edu={getEducation()} />
        <Tools caps={caps} />
        <ContactCTA p={p} />
      </div>
    </>
  );
}
