import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import AgentStudio from "@/components/ai/AgentStudio";
import ProjectVideos from "@/components/media/ProjectVideos";
import ProjectTile from "@/components/work/ProjectTile";
import { getProfile, getProject, getService, getServices, getVideos, toTile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Zain Qasim", title: s.title, description: s.description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: ["/opengraph-image"] },
  };
}

/** One service: what you get, how it works, real projects, questions. All words live in content/services.json. */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const profile = getProfile();
  const others = getServices().filter((x) => x.slug !== s.slug);
  const work = s.work.flatMap((w) => {
    const p = getProject(w.slug);
    return p ? [{ p, note: w.note }] : [];
  });

  const url = `${SITE_URL}/services/${s.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      provider: { "@type": "Person", name: profile.name, jobTitle: profile.title, url: SITE_URL },
      areaServed: "Worldwide",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
  ];

  return (
    <div className="page-enter">
      <PageHero label={`Services · ${s.name}`} lines={[s.h1[0], <span key="b" className="serif">{s.h1[1]}</span>]} intro={s.intro}>
        <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 350 }}>
          <Link href="/contact" className="btn btn-primary">
            Start a project <span aria-hidden>→</span>
          </Link>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Ask on WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="wrap pb-10 md:pb-24">
        <SectionHead index="01" label="Real projects" lines={[s.workHeading[0], <span key="b" className="serif">{s.workHeading[1]}</span>]} />
        <ul className="mt-10 grid gap-x-6 gap-y-7 md:gap-y-12 md:mt-14 lg:grid-cols-2 lg:gap-y-16">
          {work.map(({ p, note }) => (
            <li key={p.slug}>
              <ProjectTile p={toTile(p)} note={note} as="h3" />
            </li>
          ))}
        </ul>
      </section>

      {s.id === "motion" && (
        <section className="wrap border-t border-line py-10 md:py-24">
          <SectionHead label="Watch" lines={["Made for my own brand,", <span key="b" className="serif">start to finish.</span>]} aside={<Link href="/motion" className="link-u text-fg">See all motion graphics videos →</Link>} />
          <div className="mt-6 md:mt-14">
            <ProjectVideos videos={getVideos().slice(0, 3)} />
          </div>
        </section>
      )}

      {s.id === "ai" && (
        <section className="wrap border-t border-line py-10 md:py-24">
          <SectionHead label="Workflow" lines={["How my AI agents", <span key="b" className="serif">work together.</span>]} aside={<Link href="/motion#ai-lab" className="link-u text-fg">See my AI workflow in the AI Lab →</Link>} />
          <div className="mt-6 md:mt-14">
            <AgentStudio portrait="/media/profile/zain-v7.png" />
          </div>
        </section>
      )}

      <section className="wrap border-t border-line py-10 md:py-24">
        <SectionHead index="02" label="What you get" lines={[s.offerHeading[0], <span key="b" className="serif">{s.offerHeading[1]}</span>]} />
        <ul className="mt-6 grid gap-3 md:mt-14 md:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {s.offer.map((o, i) => (
            <li key={o.t} className="rounded-[28px] border border-line bg-surface p-5 md:p-7" data-reveal style={{ ["--d" as string]: (i % 3) * 70 }}>
              <h3 className="t-h3">{o.t}</h3>
              <p className="mt-3 leading-relaxed text-fg-2">{o.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap border-t border-line py-10 md:py-24">
        <SectionHead index="03" label="Process" lines={["How we would", <span key="b" className="serif">work together.</span>]} />
        <ol className="mt-10 grid gap-x-6 gap-y-6 md:gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {s.steps.map((x, i) => (
            <li key={x.t} className="border-t-2 border-lime pt-5" data-reveal style={{ ["--d" as string]: i * 70 }}>
              <span className="font-[family-name:var(--ff-display)] font-semibold text-lime">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h2 mt-3">{x.t}</h3>
              <p className="mt-3 leading-relaxed text-fg-2">{x.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap border-t border-line py-10 md:py-24">
        <SectionHead index="04" label="Questions" lines={["Good questions,", <span key="b" className="serif">straight answers.</span>]} />
        <dl className="mt-10 grid gap-x-12 gap-y-6 md:gap-y-10 md:mt-14 md:grid-cols-2">
          {s.faqs.map((f) => (
            <div key={f.q} data-reveal>
              <dt className="t-h3">{f.q}</dt>
              <dd className="mt-3 max-w-[60ch] leading-relaxed text-fg-2">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="wrap border-t border-line py-12 md:py-16" aria-label="Other services">
        <h2 className="t-label text-fg-3">Other services</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <Link href="/services" className="t-h3 block rounded-full bg-accent px-6 py-3 text-ink">
              All services
            </Link>
          </li>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} className="t-h3 block rounded-full border border-line-strong px-6 py-3 transition-colors hover:border-lime hover:text-lime">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
