import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AutoVideo from "@/components/media/AutoVideo";
import { BrowserFrame, PhoneFrame } from "@/components/work/Devices";
import { getCapabilities, getProject, getServices, getVideos } from "@/lib/content";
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

/** All services: one card each, with real work on top. Words come from services.json and capabilities.json. */
export default function ServicesPage() {
  const services = getServices();
  const text = Object.fromEntries(getCapabilities().services.map((c) => [c.id, c.text]));
  const clips = getVideos().filter((v) => v.aspect === "9:16" && v.preview).slice(0, 2);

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
        intro="Pick the one you need, or combine them. I am a designer and developer in Lahore, Pakistan, so one person can take your project from the first idea to the live website and the video that promotes it."
      />

      <section className="wrap pb-16 md:pb-24" aria-label="All services">
        <ul className="grid gap-6 lg:grid-cols-2">
          {services.map((s) => {
            const p = getProject(s.work[0].slug);
            const showClips = s.id === "motion" && clips.length > 0;
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="work-tile group flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-surface transition-colors duration-300 hover:border-lime" data-cursor="Open">
                  <div className="work-stage !rounded-none" style={{ background: p?.stage }}>
                    {showClips ? (
                      <div className="flex h-full w-full items-center justify-center gap-[5%] py-[4%]">
                        {clips.map((v) => (
                          <AutoVideo key={v.id} src={v.preview!} poster={v.poster} label={v.title} sizes="(min-width:1024px) 18vw, 40vw" className="relative aspect-[9/16] h-full overflow-hidden rounded-[18px] shadow-2xl" />
                        ))}
                      </div>
                    ) : (
                      p?.cover && (
                        <>
                          <div className="work-desk">
                            <BrowserFrame src={p.cover} video={p.live?.desktop} alt={`${p.name} website`} url={p.url} sizes="(min-width:1024px) 45vw, 80vw" />
                          </div>
                          {p.screenshots.mobile[0] && (
                            <div className="work-phone">
                              <PhoneFrame src={p.screenshots.mobile[0]} video={p.live?.mobile} alt={`${p.name} on mobile`} sizes="(min-width:1024px) 16vw, 24vw" />
                            </div>
                          )}
                        </>
                      )
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="t-h2 transition-colors group-hover:text-lime">{s.name}</h2>
                      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-lg text-ink transition-transform duration-500 group-hover:-rotate-45">→</span>
                    </div>
                    <p className="mt-3 max-w-[56ch] leading-relaxed text-fg-2">{text[s.id]}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.offer.map((o) => (
                        <li key={o.t} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg-2">
                          {o.t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
