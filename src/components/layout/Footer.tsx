import Link from "next/link";
import Monogram from "@/components/brand/Monogram";
import CopyEmail from "@/components/contact/CopyEmail";
import BackToTop from "@/components/layout/BackToTop";
import { getProfile } from "@/lib/content";
import { NAV } from "@/lib/site";

export default function Footer() {
  const p = getProfile();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-bg">
      <div className="wrap pt-16 pb-8">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <p className="t-label text-fg-3">Say hello</p>
            <div className="mt-4">
              <CopyEmail email={p.email} className="t-h2 text-left" />
            </div>
            <p className="mt-6 max-w-md text-fg-2">
              {p.availability}. Based in {p.location}, working with clients worldwide.
            </p>
          </div>
          <div className="col-span-6 lg:col-span-2 lg:col-start-8">
            <p className="t-label text-fg-3">Pages</p>
            <ul className="mt-4 space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link className="link-u text-fg-2 hover:text-fg" href={n.href}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <p className="t-label text-fg-3">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {p.socials.map((s) => (
                <li key={s.label}>
                  <a className="link-u text-fg-2 hover:text-fg" href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a className="link-u text-fg-2 hover:text-fg" href={p.cv} download>
                  Download CV <span aria-hidden>↓</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized signature */}
      <div className="wrap select-none" aria-hidden>
        <div className="flex items-end justify-between gap-4 border-t border-line pt-6">
          <p className="t-mega -mb-[0.1em] whitespace-nowrap text-[clamp(2.4rem,10.2vw,11rem)] uppercase text-fg/95" data-reveal>
            Zain Qasim<span className="text-lime">.</span>
          </p>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-fg-3">
        <div className="flex items-center gap-3">
          <Monogram size={16} title="" />
          <span>© {year} Zain Qasim. Designed and built by Zain, with AI.</span>
        </div>
        <BackToTop />
      </div>
    </footer>
  );
}
