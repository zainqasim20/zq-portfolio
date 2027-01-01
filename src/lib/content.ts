// Content loader. All portfolio data lives in /content as JSON so routine
// updates never touch component code. Read at build time (server only).
import "server-only";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content");

function readJSON<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8")) as T;
}

/**
 * Adds the file's own fingerprint to every /media link ("…/live.mp4?v=1a2b3c4d").
 * Browsers and Vercel may then keep a file for good (next.config.ts), and a
 * changed file gets a new link at once: fast repeat visits, never an old picture.
 */
const prints = new Map<string, string>();
function stamp<T>(x: T): T {
  if (typeof x === "string") {
    if (!x.startsWith("/media/")) return x;
    const file = path.join(process.cwd(), "public", x);
    const info = fs.statSync(file, { throwIfNoEntry: false });
    if (!info) return x;
    const key = `${x}:${info.size}:${info.mtimeMs}`;
    if (!prints.has(key)) prints.set(key, createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8));
    return `${x}?v=${prints.get(key)}` as T;
  }
  if (Array.isArray(x)) return x.map(stamp) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, stamp(v)])) as T;
  return x;
}

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };
export type Social = { label: string; url: string };

export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  tagline: string;
  location: string;
  timezone: string;
  yearsExperience: string;
  availability: string;
  email: string;
  phone: string;
  whatsapp: string;
  cv: string;
  portrait: string | null;
  socials: Social[];
  summary: string;
  about: string[];
  stats: Stat[];
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | null;
  type: string;
  points: string[];
};

export type Education = {
  education: { degree: string; school: string; start: string; end: string }[];
  certifications: { name: string; issuer: string; year: number; detail: string; /** Official public page that proves it. */ url?: string }[];
};

export type Capabilities = {
  services: { id: string; number: string; title: string; text: string; items: string[] }[];
  tools: { group: string; items: string[] }[];
};

/** One page under /services (content/services.json). `id` matches a service in capabilities.json. */
export type Service = {
  slug: string;
  id: string;
  name: string;
  /** One line for the Services menu. */
  short: string;
  /** Google title (the site adds the name after it) and description. */
  title: string;
  description: string;
  h1: [string, string];
  intro: string;
  offerHeading: [string, string];
  offer: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  workHeading: [string, string];
  work: { slug: string; note: string }[];
  faqs: { q: string; a: string }[];
};

export type ProjectVideo = {
  src: string;
  poster?: string;
  preview?: string;
  aspect: "16:9" | "9:16" | "1:1" | "4:5";
  title: string;
  kind: "original" | "portfolio-showcase";
};

export type Project = {
  slug: string;
  name: string;
  url: string | null;
  industry: string;
  region: string | null;
  type: string;
  order: number;
  featured: boolean;
  accent: string;
  /** Colour behind the mockups on Home and Projects: always the brand's own colour, never grey. */
  stage: string;
  categories: string[];
  role: string;
  services: string[];
  summary: string;
  contribution: string[];
  year: number | null;
  cover: string | null;
  screenshots: { desktop: string[]; mobile: string[]; full: string[] };
  /** Screen recordings of the live site (scripts/record-site.mjs). */
  live?: { desktop: string; mobile: string; recordedAt: string };
  videos: ProjectVideo[];
  outcomes: string[];
  status: string;
};

export type MotionTab = { id: string; label: string; shape: string; text: string };

export type Video = {
  id: string;
  /** Motion page tabs it belongs to: ids from content/motion-tabs.json. */
  tabs: string[];
  title: string;
  brand: string;
  project?: string;
  category: string;
  aspect: "16:9" | "9:16" | "1:1" | "4:5";
  src: string;
  poster: string;
  preview?: string;
  captions?: string;
  duration?: number;
  kind: "original" | "portfolio-showcase";
  description?: string;
  order?: number;
};

/** Tabs on the Projects page and the project categories each one collects. Keep it to a few. */
export const WORK_TABS: Record<string, string[]> = {
  Websites: ["Websites", "Development", "E-Commerce"],
  "Apps & Products": ["Product Design", "Mobile Applications"],
  "Motion & AI": ["Motion Graphics", "3D Animation", "Video Editing", "AI Automation"],
};

export const getProfile = () => stamp(readJSON<Profile>("profile.json"));
export const getExperience = () => readJSON<Experience[]>("experience.json");
export const getEducation = () => readJSON<Education>("education.json");
export const getCapabilities = () => readJSON<Capabilities>("capabilities.json");

export const getServices = () => readJSON<Service[]>("services.json");
export const getService = (slug: string) => getServices().find((s) => s.slug === slug) ?? null;

/** A video whose file or poster was never uploaded stays hidden, so nothing on the site is broken. */
const uploaded = (v: { src: string; poster?: string }) =>
  [v.src, v.poster].every((f) => !f || /^https?:/.test(f) || fs.existsSync(path.join(process.cwd(), "public", f)));

export function getProjects(): Project[] {
  const dir = path.join(ROOT, "projects");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJSON<Project>(`projects/${f}`))
    .map((p) => ({ ...p, videos: p.videos.filter(uploaded) }))
    .map(stamp)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug) ?? null;
}

/** What a project tile needs (components/work/ProjectTile.tsx). */
export const toTile = (p: Project) => ({
  slug: p.slug,
  name: p.name,
  type: p.type,
  region: p.region,
  summary: p.summary,
  stage: p.stage,
  cover: p.cover,
  mobile: p.screenshots.mobile[0] ?? null,
  url: p.url,
  live: p.live?.desktop ?? null,
  liveMobile: p.live?.mobile ?? null,
});

export const getMotionTabs = () => readJSON<MotionTab[]>("motion-tabs.json");

/** Videos on the Motion page. Website walkthroughs are not here: they live in their project's JSON and page. */
export function getVideos(): Video[] {
  const dir = path.join(ROOT, "videos");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJSON<Video>(`videos/${f}`))
    .filter(uploaded)
    .map(stamp)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatMonth(ym: string | null) {
  if (!ym) return "Present";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
