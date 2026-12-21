import React from "react";
import { Composition, type CalculateMetadataFunction } from "remotion";
import { WebsiteShowcase, totalSeconds, type ShowcaseProps } from "./compositions/WebsiteShowcase";
import { Showreel, reelSeconds, type ShowreelProps } from "./compositions/Showreel";
import { AIWorkflow, AI_SECONDS } from "./compositions/AIWorkflow";

const FPS = 30;

const meta: CalculateMetadataFunction<ShowcaseProps> = ({ props }) => ({
  durationInFrames: Math.round(totalSeconds(props) * FPS),
});

// Placeholder props for Remotion Studio; real renders pass --props.
const sample: ShowcaseProps = {
  name: "The Florist",
  type: "E-commerce",
  region: "UAE",
  host: "theflorist.ae",
  accent: "#C97B84",
  role: "Product designer, end to end",
  services: ["Occasion-based shopping", "Subscription flows"],
  desktopFull: "projects/the-florist/desktop-full.jpg",
  desktopHome: "projects/the-florist/desktop-home.jpg",
  desktopFullRatio: 6,
  desktopPages: ["projects/the-florist/desktop-page-1.jpg", "projects/the-florist/desktop-page-2.jpg"],
  mobileFull: "projects/the-florist/mobile-full.jpg",
  mobileFullRatio: 12,
  mobileHome: "projects/the-florist/mobile-home.jpg",
  audio: true,
};

const reelMeta: CalculateMetadataFunction<ShowreelProps> = ({ props }) => ({ durationInFrames: Math.round(reelSeconds(props) * FPS) });
const reelSample: ShowreelProps = { projects: [], audio: true };

export const Root: React.FC = () => (
  <>
    <Composition id="Showreel-16x9" component={Showreel} width={1920} height={1080} fps={FPS} durationInFrames={900} defaultProps={reelSample} calculateMetadata={reelMeta} />
    <Composition id="Showreel-9x16" component={Showreel} width={1080} height={1920} fps={FPS} durationInFrames={900} defaultProps={reelSample} calculateMetadata={reelMeta} />
    <Composition id="AIWorkflow-16x9" component={AIWorkflow} width={1920} height={1080} fps={FPS} durationInFrames={AI_SECONDS * FPS} defaultProps={{ audio: true }} />
    <Composition id="AIWorkflow-9x16" component={AIWorkflow} width={1080} height={1920} fps={FPS} durationInFrames={AI_SECONDS * FPS} defaultProps={{ audio: true }} />
    <Composition id="Showcase-16x9" component={WebsiteShowcase} width={1920} height={1080} fps={FPS} durationInFrames={780} defaultProps={sample} calculateMetadata={meta} />
    <Composition id="Showcase-9x16" component={WebsiteShowcase} width={1080} height={1920} fps={FPS} durationInFrames={780} defaultProps={sample} calculateMetadata={meta} />
    <Composition id="Showcase-1x1" component={WebsiteShowcase} width={1080} height={1080} fps={FPS} durationInFrames={780} defaultProps={sample} calculateMetadata={meta} />
  </>
);
