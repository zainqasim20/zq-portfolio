import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Avatar from "@/components/Avatar";
import CopyEmail from "@/components/contact/CopyEmail";
import SplitLines from "@/components/motion/SplitLines";
import { siBehance, siInstagram } from "simple-icons";
import { getProfile } from "@/lib/content";
import { WHATSAPP_FILLED } from "@/lib/whatsapp-icon";

export const metadata: Metadata = {
  title: "Contact: Start a Project",
  description: "Start a project with Zain Qasim: product design, websites, AI automation or motion. Email, WhatsApp or the contact form.",
  alternates: { canonical: "/contact" },
};

// Filled icons, drawn with fill-rule evenodd (details are cut out of the shape)
const ICONS = {
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM20 8l-8 5-8-5V6l8 5 8-5z",
  wa: WHATSAPP_FILLED,
  phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  in: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  be: siBehance.path,
  ig: siInstagram.path,
  cv: "M6 2h7.5v6.5H20V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM15 2.5 19.5 7H15zM11 11h2v4h2.5L12 18.5 8.5 15H11z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
      <path d={d} fillRule="evenodd" />
    </svg>
  );
}

export default function ContactPage() {
  const p = getProfile();
  return (
    <div className="page-enter contact-page">
      <section className="hero-load wrap grid-12 gap-y-9 md:gap-y-16 pt-[calc(var(--header-h)+18px)] md:pt-[calc(var(--header-h)+5vh)] pb-10 md:pb-24">
        <div className="col-span-12 lg:col-span-5">
          <p className="t-label mb-4 flex md:mb-8 items-center gap-3 text-fg-3" data-reveal>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Contact
          </p>
          <SplitLines as="h1" lines={["Have a project", <span key="q" className="serif">in mind?</span>]} className="t-display" />
          <p className="t-lead mt-4 max-w-[32ch] md:mt-8 text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing. Tell me a little about it below.
          </p>

          {p.portrait && (
            <div className="mt-5 flex items-center gap-4 md:mt-10" data-reveal>
              <Avatar src={p.portrait} name="Zain Qasim" size={64} className="ring-2 ring-lime/60" />
              <div>
                <p className="font-[family-name:var(--ff-display)] font-semibold">Zain Qasim</p>
                <p className="flex items-center gap-2 text-sm text-fg-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                  {p.availability}
                </p>
              </div>
            </div>
          )}

          <div className="mt-5 rounded-[22px] border border-line bg-bg-2 p-4 md:mt-8 md:p-6" data-reveal>
            <p className="t-label flex items-center gap-2 text-fg-3"><span className="text-lime"><Icon d={ICONS.mail} /></span> Email</p>
            <div className="mt-3">
              <CopyEmail email={p.email} className="font-[family-name:var(--ff-display)] text-[clamp(0.9rem,4vw,1.35rem)] font-semibold" />
            </div>
          </div>

          <ul className="mt-2 grid grid-cols-2 gap-2 md:mt-3 md:gap-3" data-reveal>
            {[
              { label: "WhatsApp", value: "Chat now", href: p.whatsapp, icon: ICONS.wa, ext: true },
              { label: "Phone", value: p.phone, href: `tel:${p.phone.replace(/\s/g, "")}`, icon: ICONS.phone, ext: false },
              ...p.socials
                .filter((s) => s.label !== "WhatsApp")
                .map((s) => ({ label: s.label, value: s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], href: s.url, icon: s.label === "LinkedIn" ? ICONS.in : s.label === "Instagram" ? ICONS.ig : ICONS.be, ext: true })),
              { label: "CV", value: "Download PDF", href: p.cv, icon: ICONS.cv, ext: false },
            ].map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(c.label === "CV" ? { download: true } : {})}
                  className="group flex h-full items-center gap-2.5 rounded-[18px] border border-line bg-bg-2 p-3 md:flex-col md:items-stretch md:justify-between md:gap-6 md:rounded-[20px] md:p-5 transition-[border-color,background-color] duration-300 hover:border-lime hover:bg-accent hover:text-ink"
                >
                  <span className="flex items-center justify-between text-lime transition-colors group-hover:text-ink">
                    <Icon d={c.icon} />
                    <span aria-hidden className="max-md:hidden transition-transform duration-300 group-hover:-rotate-45">→</span>
                  </span>
                  <span className="min-w-0">
                    <span className="t-label block text-fg-3 transition-colors group-hover:text-ink/70">{c.label}</span>
                    <span className="mt-0.5 block truncate text-[0.78rem] tracking-tight md:mt-1 md:tracking-normal font-semibold sm:text-base">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="t-label mt-5 text-fg-3" data-reveal>{p.location} · GMT+5</p>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal style={{ ["--d" as string]: 200 }}>
          <ContactForm email={p.email} />
        </div>
      </section>
    </div>
  );
}
