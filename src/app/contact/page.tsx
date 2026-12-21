import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import SplitLines from "@/components/motion/SplitLines";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Zain Qasim: product design, websites, AI automation or motion. Email, WhatsApp or the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const p = getProfile();
  return (
    <div className="page-enter">
      <section className="hero-load wrap grid-12 gap-y-16 pt-[calc(var(--header-h)+12vh)] pb-16 md:pb-24">
        <div className="col-span-12 lg:col-span-5">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
            Contact
          </p>
          <SplitLines as="h1" lines={["Have a project", <span key="q" className="serif">in mind?</span>]} className="t-display" />
          <p className="t-lead mt-8 max-w-[32ch] text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing. Tell me a little about it below.
          </p>

          <div className="mt-14 space-y-8" data-reveal>
            <div>
              <p className="t-label text-fg-3">Email</p>
              <div className="mt-3">
                <CopyEmail email={p.email} className="text-xl" />
              </div>
            </div>
            <div>
              <p className="t-label text-fg-3">WhatsApp</p>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="link-u mt-3 inline-block text-xl">
                {p.phone} ↗
              </a>
            </div>
            <div>
              <p className="t-label text-fg-3">Elsewhere</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg">
                {p.socials
                  .filter((s) => s.label !== "WhatsApp")
                  .map((s) => (
                    <li key={s.label}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-u">
                        {s.label} ↗
                      </a>
                    </li>
                  ))}
                <li>
                  <a href={p.cv} download className="link-u">
                    Download CV ↓
                  </a>
                </li>
              </ul>
            </div>
            <p className="t-label text-fg-3">{p.location} · GMT+5</p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal style={{ ["--d" as string]: 200 }}>
          <ContactForm email={p.email} />
        </div>
      </section>
    </div>
  );
}
