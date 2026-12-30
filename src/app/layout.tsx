import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BottomTabs from "@/components/layout/BottomTabs";
import SmoothScroll from "@/components/motion/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import Cursor from "@/components/motion/Cursor";
import { getProfile, getProject, getServices, getVideos } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Clash Display + Satoshi (Fontshare, ITF Free Font Licence: free for commercial use). Self-hosted.
const display = localFont({
  variable: "--ff-display",
  display: "swap",
  src: [
    { path: "../fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "../fonts/ClashDisplay-600.woff2", weight: "600" },
    { path: "../fonts/ClashDisplay-700.woff2", weight: "700" },
  ],
});
const sans = localFont({
  variable: "--ff-body",
  display: "swap",
  src: [
    { path: "../fonts/Satoshi-400.woff2", weight: "400" },
    { path: "../fonts/Satoshi-500.woff2", weight: "500" },
    { path: "../fonts/Satoshi-700.woff2", weight: "700" },
  ],
});
const mono = JetBrains_Mono({ variable: "--ff-code", subsets: ["latin"], display: "swap" });

const DESCRIPTION =
  "Zain Qasim is an AI Designer & Developer in Lahore, Pakistan: product design, websites, AI agents and motion graphics for brands worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zain Qasim — AI Designer & Developer",
    template: "%s — Zain Qasim",
  },
  description: DESCRIPTION,
  applicationName: "Zain Qasim",
  authors: [{ name: "Zain Qasim", url: SITE_URL }],
  creator: "Zain Qasim",
  keywords: [
    "Zain Qasim",
    "AI Designer & Developer",
    "AI Product Designer",
    "AI Product Designer and Developer",
    "UI UX Designer Pakistan",
    "Creative Developer",
    "Website Designer and Developer",
    "Motion Graphics Designer",
    "AI Automation",
    "AI Agent Developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Zain Qasim",
    title: "Zain Qasim — AI Designer & Developer",
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Zain Qasim — AI Designer & Developer", description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Pictures for the Services panel: one designed phone screen, one live site, three videos that are not about websites. */
function serviceMedia() {
  const phone = getProject("the-florist")!, site = getProject("perfect-food-industries")!;
  const clips = getVideos().filter((v) => v.aspect === "9:16" && v.preview).slice(0, 3).map((v) => ({ poster: v.poster, preview: v.preview! }));
  return { phone: phone.screenshots.mobile[0], site: { image: site.screenshots.desktop[0], url: site.url ?? null }, clips };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const p = getProfile();
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.title,
    url: SITE_URL,
    email: `mailto:${p.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    sameAs: p.socials.filter((s) => !s.url.includes("wa.me")).map((s) => s.url),
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Agriculture, Faisalabad" },
    knowsAbout: ["Product Design", "UI/UX Design", "Web Development", "AI Agents", "Motion Graphics", "Video Editing"],
  };

  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');" +
              // a reload always starts at the top of the page (Zain, 2026-12-30); back/forward keeps its place
              "try{if(performance.getEntriesByType('navigation')[0].type==='reload'){var h=history,used=0,ev=['wheel','touchstart','keydown','pointerdown'];h.scrollRestoration='manual';if(location.hash)h.replaceState(h.state,'',location.pathname+location.search);var free=function(){used=1;h.scrollRestoration='auto';ev.forEach(function(e){removeEventListener(e,free)})};ev.forEach(function(e){addEventListener(e,free,{passive:true})});var top0=function(){used||scrollTo(0,0)};top0();addEventListener('DOMContentLoaded',top0);addEventListener('load',function(){top0();setTimeout(top0,60)})}}catch(e){}",
          }}
        />
        <SmoothScroll />
        <RevealObserver />
        <Header cv={p.cv} services={getServices().map((s) => ({ href: `/services/${s.slug}`, id: s.id, label: s.name, short: s.short }))} media={serviceMedia()} />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
        <BottomTabs />
        <WhatsAppButton href={p.whatsapp} />
        <Cursor />
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
