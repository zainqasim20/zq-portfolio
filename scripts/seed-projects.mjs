// One-off seed: writes one JSON file per project into content/projects.
// Safe to re-run: it skips projects that already have a file, so it never
// overwrites edits made later.
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("content/projects");
fs.mkdirSync(dir, { recursive: true });

const projects = [
  {
    slug: "perfect-food-industries",
    name: "Perfect Food Industries",
    url: "https://perfectfood.com.pk/",
    industry: "Food manufacturing",
    region: "Pakistan",
    type: "Corporate website",
    order: 1,
    featured: true,
    accent: "#E2A73B",
    categories: ["Websites", "Development", "UI/UX Design"],
    role: "Designer & developer, end to end",
    services: ["UX design", "Visual design", "WordPress development", "Launch", "SEO", "Content management"],
    summary: "A corporate website I designed and developed end to end, from UX and visual design to WordPress build and launch. I still manage its SEO and content.",
    contribution: [
      "Planned the site structure and page hierarchy.",
      "Designed the visual direction and page layouts.",
      "Built and launched the site on WordPress.",
      "Manage ongoing SEO and content updates."
    ]
  },
  {
    slug: "the-florist",
    name: "The Florist",
    url: "https://theflorist.ae/",
    industry: "Luxury floral e-commerce",
    region: "UAE",
    type: "E-commerce",
    order: 2,
    featured: true,
    accent: "#C97B84",
    categories: ["E-Commerce", "Product Design", "UI/UX Design"],
    role: "Product designer, end to end",
    services: ["Information architecture", "Product design", "Subscription flows", "AI-assisted product discovery"],
    summary: "End-to-end design for a luxury UAE flower shop, built around how people actually shop for flowers: by occasion.",
    contribution: [
      "Designed an occasion-based information architecture.",
      "Designed subscription flows.",
      "Used AI-assisted product discovery during design."
    ]
  },
  {
    slug: "taskerz",
    name: "Taskerz",
    url: "https://taskerz.com/",
    industry: "Service marketplace",
    region: null,
    type: "Two-sided marketplace",
    order: 3,
    featured: true,
    accent: "#3E7BFA",
    categories: ["Product Design", "UI/UX Design", "Motion Graphics", "3D Animation"],
    role: "Product designer & motion designer",
    services: ["Information architecture", "Search-to-booking flow", "3D video ads", "2D video ads"],
    summary: "Information architecture and the search-to-booking journey for a two-sided service marketplace, plus the 3D and 2D video ad campaigns that promote it.",
    contribution: [
      "Structured the marketplace's information architecture.",
      "Designed the search-to-booking flow.",
      "Produced 3D concept animations and 2D video ads in 9:16."
    ]
  },
  {
    slug: "safer-driver",
    name: "Safer Driver",
    url: "https://saferdriverdubai.ae/",
    industry: "Chauffeur services",
    region: "Dubai, UAE",
    type: "Booking experience",
    order: 4,
    featured: true,
    accent: "#D4AF37",
    categories: ["Product Design", "Mobile Applications", "Motion Graphics", "3D Animation"],
    role: "Product designer & motion designer",
    services: ["Mobile-first booking flow", "Accessible interactions", "3D and 2D video ads"],
    summary: "A mobile-first booking flow with accessible tap targets for a Dubai chauffeur service, and 12–14 second 3D and 2D ads that end on price and contact.",
    contribution: [
      "Designed the mobile-first booking flow with accessible tap targets.",
      "Produced 12–14 s 3D and 2D ads, including route-map animations, ending on price and contact CTAs."
    ]
  },
  {
    slug: "safe-driver-uae",
    name: "Safe Driver UAE",
    url: "https://safedriveruae.com/",
    industry: "Chauffeur services",
    region: null,
    type: "Booking experience",
    order: 5,
    featured: false,
    accent: "#2BB673",
    categories: ["Product Design", "Mobile Applications", "Motion Graphics"],
    role: "Product designer & motion designer",
    services: ["Booking flow", "Mobile interfaces", "Animated ads"],
    summary: "Mobile booking experience and animated promotional ads for a UAE chauffeur service.",
    contribution: [
      "Designed the mobile-first booking flow.",
      "Produced short 3D and 2D animated ads ending on price and contact CTAs."
    ]
  },
  {
    slug: "hadir-247",
    name: "Hadir 247",
    url: "https://hadir247.com/",
    industry: "Government transaction services",
    region: "Saudi Arabia",
    type: "Video campaign",
    order: 6,
    featured: true,
    accent: "#1FA37A",
    categories: ["Motion Graphics", "3D Animation", "Video Editing"],
    role: "Video editor & motion designer",
    services: ["Talking-head explainers", "3D icon B-roll", "Keyword captions", "3D brand campaign"],
    summary: "Talking-head explainers with 3D icon B-roll and keyword captions, plus a premium 3D brand campaign, for a Saudi transaction services brand.",
    contribution: [
      "Edited talking-head explainer videos.",
      "Animated 3D icon B-roll and keyword captions.",
      "Produced a premium 3D brand campaign."
    ]
  },
  {
    slug: "danyal-editx",
    name: "Danyal Editx",
    url: "https://danyaleditx.vercel.app/",
    industry: "Video editing studio",
    region: null,
    type: "Video series",
    order: 7,
    featured: false,
    accent: "#8B5CF6",
    categories: ["Motion Graphics", "Video Editing"],
    role: "Motion designer",
    services: ["Service-explainer series", "Dark UI dashboards", "Kinetic typography"],
    summary: "A templated service-explainer video series built on dark UI dashboards and kinetic typography.",
    contribution: [
      "Designed a reusable template for a service-explainer series.",
      "Animated dark UI dashboards and kinetic typography."
    ]
  },
  {
    slug: "gozowo",
    name: "GoZowo",
    url: "https://gozowo.com/",
    industry: "Heavy-vehicle booking",
    region: null,
    type: "Booking platform",
    order: 8,
    featured: true,
    accent: "#F26B1D",
    categories: ["Product Design", "UI/UX Design", "Mobile Applications"],
    role: "Product designer",
    services: ["Requester journeys", "Operator journeys", "Real-time job status"],
    summary: "Separate journeys for people who book heavy vehicles and the field operators who run the jobs, with real-time job status.",
    contribution: [
      "Designed separate requester and operator journeys.",
      "Designed real-time job-status flows."
    ]
  },
  {
    slug: "korric",
    name: "Korric",
    url: "https://korric.com/",
    industry: "Riding gear e-commerce",
    region: null,
    type: "E-commerce",
    order: 9,
    featured: false,
    accent: "#E23B3B",
    categories: ["E-Commerce", "UI/UX Design"],
    role: "Product designer",
    services: ["Product discovery", "Purchase journeys", "AI-assisted merchandising tests"],
    summary: "Discovery and interaction design across purchase journeys for a riding gear store, with AI-assisted layout and merchandising tests.",
    contribution: [
      "Designed product discovery and purchase journeys.",
      "Ran AI-assisted layout and merchandising tests."
    ]
  },
  {
    slug: "bikebox",
    name: "BikeBox",
    url: "https://bikeboxmt.com/",
    industry: "Riding gear e-commerce",
    region: null,
    type: "E-commerce",
    order: 10,
    featured: false,
    accent: "#F5B700",
    categories: ["E-Commerce", "UI/UX Design"],
    role: "Product designer",
    services: ["Shopping interactions", "Product discovery"],
    summary: "Shopping interactions and product discovery for a riding gear e-commerce store.",
    contribution: [
      "Designed discovery and interaction patterns across purchase journeys.",
      "Ran AI-assisted layout and merchandising tests."
    ]
  },
  {
    slug: "apex-skyline",
    name: "Apex Skyline",
    url: "https://apexskyline.ae/",
    industry: "Construction & services",
    region: "UAE",
    type: "Corporate website",
    order: 11,
    featured: false,
    accent: "#4A90C2",
    categories: ["Websites", "UI/UX Design"],
    role: "Website designer",
    services: ["Page architecture", "Credibility-led layouts", "Enquiry flows"],
    summary: "Page architecture built on credibility signals and enquiry flows for a UAE construction and services company.",
    contribution: [
      "Planned page architecture around credibility signals.",
      "Designed enquiry flows and scalable service-page templates."
    ]
  },
  {
    slug: "swiftmep",
    name: "SwiftMEP",
    url: "https://swiftmep.ae/",
    industry: "MEP services",
    region: "UAE",
    type: "Corporate website",
    order: 12,
    featured: false,
    accent: "#00A3E0",
    categories: ["Websites", "UI/UX Design"],
    role: "Website designer",
    services: ["Service-page architecture", "Enquiry flows"],
    summary: "Service-page architecture and enquiry flows for a UAE MEP services company.",
    contribution: [
      "Designed scalable service-page templates.",
      "Designed enquiry flows."
    ]
  },
  {
    slug: "now-mobile",
    name: "NOW Mobile",
    url: "https://nowmobile.co.uk/",
    industry: "Telecommunications",
    region: "United Kingdom",
    type: "Responsive web interface",
    order: 13,
    featured: true,
    accent: "#E6007E",
    categories: ["UI/UX Design", "Websites"],
    role: "UI/UX designer at NOW Software",
    services: ["Responsive UI/UX", "Component-based design", "Cross-device consistency"],
    summary: "The responsive, component-based web interface for NOW Mobile, a UK mobile service brand, kept consistent across desktop, tablet and mobile.",
    contribution: [
      "Designed the responsive, component-based web interface.",
      "Kept layouts consistent across desktop, tablet and mobile."
    ]
  },
  {
    slug: "personal-brand-content",
    name: "Personal Brand Content",
    url: "https://www.tiktok.com/@mubin.faisal.ahmed",
    industry: "Creator content",
    region: "Social media",
    type: "Short-form video",
    order: 14,
    featured: false,
    accent: "#FE2C55",
    categories: ["Video Editing"],
    role: "Editor & content manager",
    services: ["Short-form editing", "Hooks", "Captions", "Sound design", "Content management"],
    summary: "Editing and managing short-form TikTok content for a personal-brand creator, from hook and cut to captions and sound.",
    contribution: [
      "Edit short-form TikTok videos from hook and cut to captions and sound.",
      "Manage the content schedule."
    ]
  },
  {
    slug: "ai-agents-automation",
    name: "AI Agents & Automation",
    url: null,
    industry: "AI workflows",
    region: "Internal",
    type: "AI workflow system",
    order: 15,
    featured: true,
    accent: "#9474FF",
    categories: ["AI Automation"],
    role: "Designer & builder",
    services: ["Claude Code workflows", "OpenAI agents", "Sub-agents", "Multi-agent workflows", "Voice-driven development"],
    summary: "The custom Claude and OpenAI agents and sub-agents I use to run design, code, video and content tasks in parallel, directed by voice.",
    contribution: [
      "Built custom agents and sub-agents with Claude Code and OpenAI.",
      "Run a voice-driven, AI-first workflow across design, development and video."
    ]
  }
];

let written = 0;
for (const p of projects) {
  const file = path.join(dir, `${p.slug}.json`);
  if (fs.existsSync(file)) continue;
  const full = {
    ...p,
    year: null,
    cover: null,
    screenshots: { desktop: [], mobile: [], full: [] },
    videos: [],
    outcomes: [],
    status: "draft-needs-review"
  };
  fs.writeFileSync(file, JSON.stringify(full, null, 2) + "\n");
  written++;
}
console.log(`Wrote ${written} new project file(s) to ${dir}`);
