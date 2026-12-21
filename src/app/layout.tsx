import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import RevealObserver from "@/components/motion/RevealObserver";
import Cursor from "@/components/motion/Cursor";
import { getProfile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({ variable: "--ff-display", subsets: ["latin"], display: "swap" });
const sans = Manrope({ variable: "--ff-body", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--ff-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--ff-code", subsets: ["latin"], display: "swap" });

const DESCRIPTION =
  "Zain Qasim is an AI Product Designer & Developer in Lahore, Pakistan. Product and UX design, websites, AI agents and motion graphics for brands worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zain Qasim — AI Product Designer & Developer",
    template: "%s — Zain Qasim",
  },
  description: DESCRIPTION,
  applicationName: "Zain Qasim",
  authors: [{ name: "Zain Qasim", url: SITE_URL }],
  creator: "Zain Qasim",
  keywords: [
    "Zain Qasim",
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
    title: "Zain Qasim — AI Product Designer & Developer",
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Zain Qasim — AI Product Designer & Developer", description: DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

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
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <SmoothScroll />
        <RevealObserver />
        <Header cv={p.cv} />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
        <Cursor />
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
