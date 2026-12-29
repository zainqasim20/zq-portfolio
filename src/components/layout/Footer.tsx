import Link from "next/link";
import Avatar from "@/components/Avatar";
import CopyEmail from "@/components/contact/CopyEmail";
import BackToTop from "@/components/layout/BackToTop";
import FootName from "@/components/layout/FootName";
import LocalTime from "@/components/layout/LocalTime";
import { getExperience, getProfile, getServices } from "@/lib/content";
import { NAV } from "@/lib/site";

/**
 * Footer: a big lime "let's talk" panel, one compact row of links (who, pages,
 * socials, local time), then the giant centred name and a slim bottom bar.
 */
export default function Footer() {
  const p = getProfile();
  const year = new Date().getFullYear();
  const now = getExperience().find((e) => !e.end);
  const link = "link-u text-[0.95rem] max-md:inline-block max-md:py-1 md:text-[1.05rem] font-medium text-fg-2 hover:text-fg";
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-bg-2">
      <div className="wrap pt-6 md:pt-16">
        {/* call to action panel */}
        <div className="foot-cta relative overflow-hidden rounded-[28px] bg-accent p-5 text-ink md:rounded-[40px] md:p-12 lg:p-14" data-reveal>
          <span aria-hidden className="absolute inset-0 opacity-20 [background-image:radial-gradient(#080808_1px,transparent_1px)] [background-size:16px_16px]" />
          <span aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[14px] border-ink/10" />
          <div className="relative grid items-end gap-5 md:gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="t-label flex items-center gap-2 text-ink/70">
                <span className="h-1.5 w-1.5 rounded-full bg-ink [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                {p.availability}
              </p>
              <h2 className="mt-3 md:mt-4 font-[family-name:var(--ff-display)] text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
                Have a project?
                <br />
                Let&apos;s talk.
              </h2>
              <div className="mt-4 md:mt-6">
                <CopyEmail
                  email={p.email}
                  className="font-[family-name:var(--ff-display)] text-[clamp(1.05rem,2vw,1.6rem)] font-semibold text-ink"
                  buttonClassName="border-ink/30 text-ink hover:bg-ink hover:text-[#f2f2ee]"
                />
              </div>
            </div>
            <div className="flex gap-2 md:gap-3 lg:flex-col lg:items-stretch">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-semibold max-md:flex-1 max-md:whitespace-nowrap md:px-7 md:py-4 text-[#f2f2ee] transition-transform hover:-translate-y-0.5">
                Start a project <span aria-hidden>→</span>
              </Link>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/30 px-5 py-3 font-semibold max-md:flex-1 max-md:whitespace-nowrap md:px-7 md:py-4 text-ink transition-colors hover:bg-ink hover:text-[#f2f2ee]">
                WhatsApp <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* links row */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-3 lg:grid-cols-5 md:py-16">
          <div className="flex items-start gap-4 max-md:hidden">
            {p.portrait && <Avatar src={p.portrait} name="" size={56} />}
            <div>
              <p className="font-[family-name:var(--ff-display)] text-lg font-semibold leading-tight">{p.name}</p>
              <p className="mt-1 text-sm text-fg-3">{p.title}</p>
            </div>
          </div>
          <nav aria-label="Footer">
            <p className="t-label text-fg-3">Pages</p>
            <ul className="mt-2 max-md:grid max-md:grid-cols-2 md:mt-4 md:space-y-2">
              {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
                <li key={n.href}>
                  <Link className={link} href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <p className="t-label text-fg-3">Services</p>
            <ul className="mt-2 md:mt-4 md:space-y-2">
              {getServices().map((s) => (
                <li key={s.slug}>
                  <Link className={link} href={`/services/${s.slug}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-md:col-span-2">
            <p className="t-label text-fg-3">Elsewhere</p>
            <ul className="mt-2 max-md:flex max-md:flex-wrap max-md:gap-x-5 md:mt-4 md:space-y-2">
              {p.socials.map((s) => (
                <li key={s.label}>
                  <a className={link} href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a className={link} href={p.cv} download>
                  Download CV <span aria-hidden>↓</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="max-md:hidden">
            <p className="t-label text-fg-3">Currently</p>
            <p className="mt-4 font-[family-name:var(--ff-display)] text-xl font-semibold leading-tight">{p.title}</p>
            <p className="mt-1 text-fg-2">Designing products at {now?.company}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-fg-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
              Open to freelance work
            </p>
            <p className="mt-2 text-sm text-fg-3">
              Lahore, <LocalTime /> my time
            </p>
          </div>
        </div>
      </div>

      {/* giant centred name */}
      <div className="select-none border-t border-line pt-4 md:pt-8" aria-hidden>
        <FootName />
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line py-3 md:py-5 !pr-24 text-sm text-fg-3">
        <span>© {year} Zain Qasim. Designed and built by Zain, with AI.</span>
        <BackToTop />
      </div>
    </footer>
  );
}
