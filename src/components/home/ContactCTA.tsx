import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import SplitLines from "@/components/motion/SplitLines";
import type { Profile } from "@/lib/content";

export default function ContactCTA({ p }: { p: Profile }) {
  return (
    <section data-scene="5" data-scene-side="1" className="relative flex min-h-[100svh] items-center py-[14vh]" aria-labelledby="cta-title">
      <div className="wrap grid-12">
        <div className="col-span-12 md:col-span-8 lg:col-span-7">
          <p className="t-label mb-8 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-blue-hi">09</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Contact
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="cta-title">Have a project</span>, <>in mind<span className="text-blue">?</span></>]} className="t-display" />
          <p className="t-lead mt-8 max-w-[34ch] text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing.
          </p>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 150 }}>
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
