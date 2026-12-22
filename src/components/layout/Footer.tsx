import Link from "next/link";
import CopyEmail from "@/components/contact/CopyEmail";
import BackToTop from "@/components/layout/BackToTop";
import LocalTime from "@/components/layout/LocalTime";
import { getProfile } from "@/lib/content";
import { NAV } from "@/lib/site";

/**
 * Footer: big call to action + copyable email, link columns, then the giant
 * centred name bleeding off the bottom edge, and a slim bottom bar.
 */
export default function Footer() {
  const p = getProfile();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-bg-2">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[60%] w-[70%] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-[120px]" />

      <div className="wrap relative pt-14 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <p className="t-label flex items-center gap-2 text-fg-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
              {p.availability}
            </p>
            <h2 className="mt-4 font-[family-name:var(--ff-display)] text-[clamp(2.2rem,4.6vw,4.4rem)] font-semibold leading-[0.95]">
              Let&apos;s build <span className="serif">something.</span>
            </h2>
            <div className="mt-6">
              <CopyEmail email={p.email} className="font-[family-name:var(--ff-display)] text-[clamp(1rem,1.8vw,1.5rem)] font-semibold" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Start a project <span aria-hidden>→</span>
              </Link>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="t-label text-fg-3">Pages</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
                <li key={n.href}>
                  <Link className="link-u text-lg font-medium text-fg-2 hover:text-fg" href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="t-label text-fg-3">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {p.socials.map((s) => (
                <li key={s.label}>
                  <a className="link-u text-lg font-medium text-fg-2 hover:text-fg" href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a className="link-u text-lg font-medium text-fg-2 hover:text-fg" href={p.cv} download>
                  Download CV <span aria-hidden>↓</span>
                </a>
              </li>
            </ul>
            <p className="t-label mt-8 text-fg-3">
              Lahore · <LocalTime /> (GMT+5)
            </p>
          </div>
        </div>
      </div>

      {/* Giant centred name, bleeding off the bottom edge */}
      <div className="relative mt-14 select-none overflow-hidden md:mt-20" aria-hidden>
        <p className="foot-name whitespace-nowrap text-center font-[family-name:var(--ff-display)] text-[14.2vw] font-semibold leading-[0.8] tracking-[-0.02em] text-fg" data-reveal>
          ZAIN QASIM<span className="text-lime">.</span>
        </p>
      </div>

      <div className="wrap relative flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-fg-3">
        <span>© {year} Zain Qasim. Designed and built by Zain, with AI.</span>
        <BackToTop />
      </div>
    </footer>
  );
}
