import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import SplitLines from "@/components/motion/SplitLines";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Zain Qasim: product design, websites, AI automation or motion. Email, WhatsApp or the contact form.",
  alternates: { canonical: "/contact" },
};

const ICONS = {
  mail: '<path d="M3 6h18v12H3z" /><path d="m3 7 9 6 9-6" />',
  wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 9.5c.3 2 2.2 4 4.5 4.6l1.2-1.2 1.8.8-.4 1.6c-3.7.2-7.3-3.3-7.1-7l1.6-.4.8 1.8z" />',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />',
  in: '<rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />',
  be: '<path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.5 2.5 0 0 1 0 5H3zM14 8h5M13 14h8a4 4 0 1 0-1 2.6" />',
  cv: '<path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M12 12v6M9.5 15.5 12 18l2.5-2.5" />',
};

function Icon({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden dangerouslySetInnerHTML={{ __html: d }} />;
}

export default function ContactPage() {
  const p = getProfile();
  return (
    <div className="page-enter">
      <section className="hero-load wrap grid-12 gap-y-16 pt-[calc(var(--header-h)+5vh)] pb-16 md:pb-24">
        <div className="col-span-12 lg:col-span-5">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Contact
          </p>
          <SplitLines as="h1" lines={["Have a project", <span key="q" className="serif">in mind?</span>]} className="t-display" />
          <p className="t-lead mt-8 max-w-[32ch] text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing. Tell me a little about it below.
          </p>

          {p.portrait && (
            <div className="mt-10 flex items-center gap-4" data-reveal>
              <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-lime/60">
                <Image quality={90} src={p.portrait} alt="Zain Qasim" fill sizes="64px" className="object-cover object-[50%_20%]" />
              </div>
              <div>
                <p className="font-[family-name:var(--ff-display)] font-semibold">Zain Qasim</p>
                <p className="flex items-center gap-2 text-sm text-fg-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                  {p.availability}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 rounded-[22px] border border-line bg-bg-2 p-6" data-reveal>
            <p className="t-label flex items-center gap-2 text-fg-3"><Icon d={ICONS.mail} /> Email</p>
            <div className="mt-3">
              <CopyEmail email={p.email} className="font-[family-name:var(--ff-display)] text-[clamp(0.9rem,4vw,1.35rem)] font-semibold" />
            </div>
          </div>

          <ul className="mt-3 grid grid-cols-2 gap-3" data-reveal>
            {[
              { label: "WhatsApp", value: "Chat now", href: p.whatsapp, icon: ICONS.wa, ext: true },
              { label: "Phone", value: p.phone, href: `tel:${p.phone.replace(/\s/g, "")}`, icon: ICONS.phone, ext: false },
              ...p.socials
                .filter((s) => s.label !== "WhatsApp")
                .map((s) => ({ label: s.label, value: s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], href: s.url, icon: s.label === "LinkedIn" ? ICONS.in : ICONS.be, ext: true })),
              { label: "CV", value: "Download PDF", href: p.cv, icon: ICONS.cv, ext: false },
            ].map((c) => (
              <li key={c.label} className={c.label === "CV" ? "col-span-2" : ""}>
                <a
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(c.label === "CV" ? { download: true } : {})}
                  className="group flex h-full flex-col justify-between gap-6 rounded-[20px] border border-line bg-bg-2 p-5 transition-[border-color,background-color] duration-300 hover:border-lime hover:bg-accent hover:text-ink"
                >
                  <span className="flex items-center justify-between text-lime transition-colors group-hover:text-ink">
                    <Icon d={c.icon} />
                    <span aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">→</span>
                  </span>
                  <span>
                    <span className="t-label block text-fg-3 transition-colors group-hover:text-ink/70">{c.label}</span>
                    <span className="mt-1 block truncate text-sm font-semibold sm:text-base">{c.value}</span>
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
