// Single source of truth for every composition. Mirrors the website's
// DESIGN_SYSTEM.md. Never inline colours, easings or springs in scenes.
import { Easing } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const display = loadDisplay("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
const serif = loadSerif("italic", { weights: ["400"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

export const theme = {
  colors: {
    bg: "#0A0A0F",
    bgAlt: "#111118",
    surface: "#17171F",
    text: "#F4F1EA",
    textDim: "#AEACB6",
    textFaint: "#8A8994",
    blue: "#5B7CFF",
    violet: "#A46BFF",
    coral: "#FF7A59",
    grad: "linear-gradient(100deg, #5B7CFF 0%, #A46BFF 52%, #FF7A59 100%)",
    line: "rgba(255,255,255,0.08)",
  },
  fonts: {
    display: display.fontFamily,
    serif: serif.fontFamily,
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
