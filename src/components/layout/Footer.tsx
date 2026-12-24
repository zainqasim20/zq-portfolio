import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import CopyEmail from "@/components/contact/CopyEmail";
import BackToTop from "@/components/layout/BackToTop";
import LocalTime from "@/components/layout/LocalTime";
import { getProfile } from "@/lib/content";
import { NAV } from "@/lib/site";

/**
 * Footer: a big lime "let's talk" panel, one compact row of links (who, pages,
 * socials, local time), then the giant centred name and a slim bottom bar.
 */
export default function Footer() {
  const p = getProfile();
  const year = new Date().getFullYear();
  const mascot = fs.existsSync(path.join(process.cwd(), "public/media/mascot/wave.webp")) ? "/media/mascot/wave.webp" : null;
  const link = "link-u text-[1.05rem] font-medium text-fg-2 hover:text-fg";
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-bg-2">
      <div className="wrap pt-4 md:pt-8">
        {/* call to action panel */}
        <div className="relative mt-16 p-7 text-ink md:p-12 lg:p-14 lg:pr-[300px]" data-reveal>
          <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[32px] bg-accent md:rounded-[40px]">
            <span className="absolute inset-0 opacity-20 [background-image:radial-gradient(#080808_1px,transparent_1px)] [background-size:16px_16px]" />
            <span className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[14px] border-ink/10" />
          </div>
          {mascot && (
            <Image src={mascot} alt="" width={720} height={1306} className="pointer-events-none absolute bottom-0 right-[3%] hidden h-[128%] w-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)] lg:block" />
          )}
          <div className="relative grid items-end gap-8 xl:grid-cols-[1fr_auto]">
            <div>
              <p className="t-label flex items-center gap-2 text-ink/70">
                <span className="h-1.5 w-1.5 rounded-full bg-ink [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                {p.availability}
              </p>
              <h2 className="mt-4 font-[family-name:var(--ff-display)] text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
                Have a project?
                <br />
                Let&apos;s talk.
              </h2>
              <div className="mt-6">
                <CopyEmail
                  email={p.email}
                  className="font-[family-name:var(--ff-display)] text-[clamp(1.05rem,2vw,1.6rem)] font-semibold text-ink"
                  buttonClassName="border-ink/30 text-ink hover:bg-ink hover:text-[#f2f2ee]"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-3 xl:flex-col xl:items-stretch">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-[#f2f2ee] transition-transform hover:-translate-y-0.5">
                Start a project <span aria-hidden>→</span>
              </Link>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/30 px-7 py-4 font-semibold text-ink transition-colors hover:bg-ink hover:text-[#f2f2ee]">
                WhatsApp <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* links row */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 md:py-16">
          <div className="col-span-2 flex items-start gap-4 md:col-span-1">
            <Image src={p.portrait ?? "/media/profile/zain-portrait.jpg"} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
            <div>
              <p className="font-[family-name:var(--ff-display)] text-lg font-semibold leading-tight">{p.name}</p>
              <p className="mt-1 text-sm text-fg-3">{p.title}</p>
            </div>
          </div>
          <nav aria-label="Footer">
            <p className="t-label text-fg-3">Pages</p>
            <ul className="mt-4 space-y-2">
              {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
                <li key={n.href}>
                  <Link className={link} href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="t-label text-fg-3">Elsewhere</p>
            <ul className="mt-4 space-y-2">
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
          <div className="col-span-2 md:col-span-1">
            <p className="t-label text-fg-3">Local time</p>
            <p className="mt-4 font-[family-name:var(--ff-display)] text-[2.2rem] font-semibold leading-none">
              <LocalTime />
            </p>
            <p className="mt-2 text-sm text-fg-3">Lahore, Pakistan (GMT+5)</p>
          </div>
        </div>
      </div>

      {/* giant centred name */}
      <div className="select-none border-t border-line pt-6 md:pt-8" aria-hidden>
        <p className="foot-name whitespace-nowrap pb-[0.06em] text-center font-[family-name:var(--ff-display)] text-[13.6vw] font-semibold leading-[0.9] tracking-[-0.03em] text-fg" data-reveal>
          ZAIN QASIM<span className="text-lime">.</span>
        </p>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-fg-3">
        <span>© {year} Zain Qasim. Designed and built by Zain, with AI.</span>
        <BackToTop />
      </div>
    </footer>
  );
}
