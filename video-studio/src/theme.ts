// Single source of truth for every composition. Mirrors the website's
// DESIGN_SYSTEM.md. Never inline colours, easings or springs in scenes.
import { Easing } from "remotion";
import { loadFont as loadGeist } from "@remotion/google-fonts/Geist";
import { loadFont as loadGeistMono } from "@remotion/google-fonts/GeistMono";

const geist = loadGeist("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
const mono = loadGeistMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

export const theme = {
  colors: {
    bg: "#08090B",
    bgAlt: "#101216",
    surface: "#15171B",
    text: "#F5F5F3",
    textDim: "#A3A7AF",
    textFaint: "#6B707A",
    blue: "#456BFF",
    violet: "#9474FF",
    line: "rgba(255,255,255,0.08)",
  },
  fonts: {
    display: geist.fontFamily,
    mono: mono.fontFamily,
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    scroll: Easing.bezier(0.45, 0, 0.2, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    soft: { damping: 26, stiffness: 70, mass: 1.1 },
  },
} as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
