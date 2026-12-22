// Single source of truth for every composition. Mirrors the website's
// DESIGN_SYSTEM.md. Never inline colours, easings or springs in scenes.
import { continueRender, delayRender, Easing, staticFile } from "remotion";

// Same fonts as the website: Clash Display + Satoshi (Fontshare), from public/fonts.
const FACES: [string, string, string][] = [
  ["Clash Display", "500", "ClashDisplay-500.woff2"],
  ["Clash Display", "600", "ClashDisplay-600.woff2"],
  ["Clash Display", "700", "ClashDisplay-700.woff2"],
  ["Satoshi", "400", "Satoshi-400.woff2"],
  ["Satoshi", "500", "Satoshi-500.woff2"],
  ["Satoshi", "700", "Satoshi-700.woff2"],
];
if (typeof document !== "undefined") {
  const handle = delayRender("Loading brand fonts");
  Promise.all(
    FACES.map(([family, weight, file]) => {
      const f = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format("woff2")`, { weight });
      document.fonts.add(f);
      return f.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch(() => continueRender(handle));
}
const display = { fontFamily: "'Clash Display', sans-serif" };
const body = { fontFamily: "'Satoshi', sans-serif" };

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
