// Single source of truth for every composition. Mirrors the website's
// DESIGN_SYSTEM.md. Never inline colours, easings or springs in scenes.
import { Easing } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/Unbounded";
import { loadFont as loadBody } from "@remotion/google-fonts/SpaceGrotesk";

const display = loadDisplay("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
const body = loadBody("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });

export const theme = {
  colors: {
    // v3 brand: true black, warm white, signature lime.
    bg: "#080808",
    bgAlt: "#0F0F0F",
    surface: "#141414",
    text: "#EDEDE8",
    textDim: "#A3A39D",
    textFaint: "#85857F",
    lime: "#C8FF3D",
    // legacy names used by older scenes → lime system
    blue: "#C8FF3D",
    violet: "#9FD21F",
    coral: "#C8FF3D",
    grad: "linear-gradient(100deg, #C8FF3D 0%, #E9FFB0 100%)",
    line: "rgba(255,255,255,0.08)",
  },
  fonts: {
    display: display.fontFamily,
    serif: display.fontFamily,
    mono: body.fontFamily,
    body: body.fontFamily,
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
