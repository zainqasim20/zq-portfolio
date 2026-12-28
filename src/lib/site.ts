export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://zainqasim.vercel.app").replace(/\/$/, "");

export const NAV = [
  { href: "/work", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/motion", label: "Motion" },
  { href: "/ai-lab", label: "AI Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
