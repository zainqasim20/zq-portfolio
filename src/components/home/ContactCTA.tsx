import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import SplitLines from "@/components/motion/SplitLines";
import type { Profile } from "@/lib/content";

export default function ContactCTA({ p }: { p: Profile }) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32" aria-labelledby="cta-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>
      <div className="wrap grid-12 relative">
        <div className="col-span-12 md:col-span-8 lg:col-span-7">
          <p className="t-label mb-4 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-lime">04</span>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
            Contact
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="cta-title">Have a project</span>, <span key="b" className="serif">in mind?</span>]} className="t-display" />
          <p className="t-lead mt-6 max-w-[34ch] text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 150 }}>
            <Magnetic>
              <Link href="/contact" className="btn btn-primary">
                Start a project <span aria-hidden>→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${p.email}`} className="btn btn-ghost">
                Email
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
