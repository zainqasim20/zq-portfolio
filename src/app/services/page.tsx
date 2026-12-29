import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceIcon from "@/components/ServiceIcon";
import { getCapabilities, getServices } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const TITLE = "Design, Website, Video & AI Services";
const DESCRIPTION = "Services by Zain Qasim in Lahore, Pakistan: UI/UX and product design, website development, motion graphics and video, AI agents and automation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url: "/services", siteName: "Zain Qasim", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

/**
 * What a client can order: icon, words and a checklist. No project screens here
 * on purpose: Zain could not tell this page from Projects (2026-12-29).
 * Words come from services.json and capabilities.json.
 */
export default function ServicesPage() {
  const services = getServices();
  const text = Object.fromEntries(getCapabilities().services.map((c) => [c.id, c.text]));

  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services by Zain Qasim",
    itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE_URL}/services/${s.slug}` })),
  };

  return (
    <div className="page-enter">
      <PageHero
        label={`Services · ${services.length} ways I can help`}
        lines={["Design, websites,", <span key="b" className="serif">video and AI.</span>]}
        intro={<>What you can hire me for. Pick one or combine them: one person takes your project from the first idea to the live website and the video that promotes it. Want proof first? <Link href="/work" className="link-u text-fg">See finished projects →</Link></>}
      />

      <section className="wrap pb-16 md:pb-24" aria-label="All services">
        <ul className="grid gap-4 md:gap-5 lg:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[32px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-lime md:p-9" data-cursor="Open">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-20 w-20 place-items-center rounded-[24px] bg-accent text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-105 md:h-24 md:w-24">
                    <ServiceIcon id={s.id} className="h-10 w-10 md:h-12 md:w-12" />
                  </span>
                  <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong text-lg transition-[transform,background-color,color] duration-500 group-hover:-rotate-45 group-hover:bg-accent group-hover:text-ink">→</span>
                </div>
                <h2 className="mt-8 font-[family-name:var(--ff-display)] text-[clamp(1.9rem,3.2vw,3.1rem)] font-semibold leading-none tracking-[-0.02em]">{s.name}</h2>
                <p className="mt-4 max-w-[56ch] leading-relaxed text-fg-2">{text[s.id]}</p>
                <p className="t-label mt-8 text-fg-3">What you can order</p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {s.offer.map((o) => (
                    <li key={o.t} className="flex items-start gap-2.5 font-medium">
                      <svg viewBox="0 0 20 20" aria-hidden className="mt-0.5 h-5 w-5 shrink-0 fill-accent">
                        <path fillRule="evenodd" d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5.200 7.400-6.300 6.700-4-3.900 1.400-1.500 2.600 2.500 4.800-5.200z" />
                      </svg>
                      {o.t}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
